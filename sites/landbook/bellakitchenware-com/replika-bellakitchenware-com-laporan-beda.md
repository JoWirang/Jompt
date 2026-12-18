# Laporan Beda — Haven Supply Digital (gabungan No. 1030)

Perbandingan antara situs asli (laporan inspeksi batch 166) dan build replika di `index.html`. Situs ini PARTIAL: dialog sign-up menutupi tengah halaman dan tidak ditutup/diisi.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Spinner hero "Loading content..." (§8A r1) | Panel hero menampilkan "Loading content..." dengan spinner melingkar saat load; muncul lagi di screenshot reload akhir | Dibangun sebagai hero yang sudah termuat (state akhir), tanpa spinner + §11 | Tidak — §8A r1 BELUM (loading) |
| 2 | Homepage | Gambar hero balon + waffle maker (§8A r2) | Panel biru kosong di satu screenshot, gambar penuh di screenshot berikutnya di load yang sama | Dibangun sebagai gambar penuh (state akhir) + §11 | Tidak — §8A r2 BELUM (loading) |
| 3 | Homepage | Carousel produk slide 1–4 (§8A r3) | Kartu masih di screenshot; tidak ada pergantian slide tertangkap | Dibangun sebagai deretan kartu produk yang terlihat penuh (state akhir) + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "Shop" dan "Recipes" (§8A r4) | Hover ditolak karena tertutup dialog sign-up; tidak ada efek hover teramati | Dibangun tanpa efek hover pada kedua tautan + §11 | Tidak — §8A r4 BELUM (tertutup dialog) |
| 5 | Homepage | Dialog sign-up (§8A r5) | Dialog "Sign up for 15% off" muncul saat scroll / setelah jeda, tidak ada gerak slide atau fade tertangkap antar screenshot | TIDAK dibangun; teks dialog hanya di §12 + §11 | Tidak — §8A r5 BELUM; dialog tidak dibangun sesuai aturan |
| 6 | Homepage | Header (§8A r6) | Header tetap di atas saat scroll | Dibangun fixed di atas + §11 | Tidak — §8A r6 BELUM (sticky/fixed) |
| 7 | Homepage | Nama produk "4qt Sl" | Terpotong di screenshot | Dibangun persis seperti tertangkap, tanpa dilengkapi + §11 | Tidak — fragmen terpotong apa adanya |
| 8 | Homepage | Kutipan "In the spotlight" | Dua kutipan terpotong di akhir ("...tightest s" dan "...excited about bel") | Dibangun persis seperti tertangkap, tanpa dilengkapi + §11 | Tidak — fragmen terpotong apa adanya |
| 9 | Homepage | Wordmark "Haven Supply Digital" besar di hero | Terpotong di tepi bawah screenshot | Dibangun penuh sebagai wordmark besar + §11 | Tidak — hanya tepi screenshot yang memotong |
| 10 | Homepage | Strip cookie bawah | Strip kecil non-covering di bawah; teks di §12 | TIDAK dibangun; teks hanya di §12 + §11 | Tidak — strip cookie tidak pernah dibangun |
| 11 | /shop | Halaman kedua Shop | "Shop Haven Supply Digital products" + "Designed for you, we've got you covered in the kitchen." + "Shop all" + "New" + "12"; tile produk terpotong di bawah screenshot, tidak ada harga terlihat | Dibangun sebagai view kedua di file yang sama; tile produk sebagai placeholder tanpa harga + §11 | Tidak |
| 12 | Homepage | Konten tengah yang tertutup dialog | Sebagian besar tengah halaman hanya tercatat dari yang terlihat di sekitar dialog | Dibangun hanya dari konten yang terlihat di sekitar dialog + §11 | Tidak — tertutup dialog, tidak teramati |

## Yang tidak bisa direplika (dan kenapa)

- Spinner hero "Loading content..." (§8A r1, BELUM): loading — dibangun state hero yang sudah termuat + §11.
- Gambar hero (§8A r2, BELUM): loading — dibangun gambar penuh + §11.
- Carousel produk (§8A r3, BELUM): tidak ada pergantian slide tertangkap — dibangun deretan kartu penuh tanpa gerakan + §11.
- Hover Shop/Recipes (§8A r4, BELUM): tertutup dialog — dibangun tanpa efek hover.
- Dialog sign-up (§8A r5, BELUM): muncul tanpa slide/fade teramati — TIDAK dibangun, teks hanya di §12.
- Header sticky (§8A r6, BELUM): dibangun fixed di atas, tanpa durasi gerak.
- Harga produk halaman Shop: tidak terlihat di screenshot — tidak dibangun.
- Konten tengah yang tertutup dialog: tidak teramati — tidak dibangun.
- Tidak ada stand-in berangka di build ini; §8A tetap "tidak tercatat" di semua baris.
- Strip cookie bawah: teks hanya di §12, tidak dibangun.
