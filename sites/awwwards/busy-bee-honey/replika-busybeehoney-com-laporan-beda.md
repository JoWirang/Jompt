# Laporan Perbedaan — Loom & Field (replika vs situs asli)

- **URL:** https://loomfield.example
- **JENIS SITUS:** Toko online / e-commerce (madu — homepage + halaman Products)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-25-lapa-awwwards (laporan-inspeksi-batch-25.md) + replika-busybeehoney-com-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Foto botol madu beruang (tutup dan label biru muda, teks merah di label), close-up madu amber dengan lebah | Panel deskriptif "[foto botol madu beruang — tutup dan label biru muda, teks merah di label; close-up madu amber dengan lebah]" | gunakan mockup atau gambar generated sebagai pengganti foto
| 2 | Homepage | "TRACE ITS SWEET JOURNEY TO YOU" | Foto lebah di sarang madu di kanan | Panel deskriptif "[foto lebah di sarang madu]" | gunakan mockup atau gambar generated sebagai pengganti foto
| 3 | Homepage | Produk (best sellers + local Loom & Field) | Masing-masing foto botol, tanpa harga | Panel deskriptif "[foto botol]" per produk, tanpa harga | gunakan mockup atau gambar generated sebagai pengganti foto
| 4 | Homepage | "FROM OUR FAMILY TO YOURS" | Hanya H3 yang tertangkap; tidak ada teks lain | Hanya H3, tanpa teks tambahan | Tidak ada — tidak dikarang | Low |
| 5 | Homepage | Modal | Tombol "Close modal" dan status "Modal content is loading" ada di data halaman, tapi TIDAK ADA modal/popup yang pernah terlihat di layar | Tidak ada modal di build (hanya catatan BELUM TERAMATI di spesifikasi) | Tidak ada — modal tidak diwujudkan karena tidak pernah terlihat | Low |
| 6 | Homepage | Header / produk / review / store finder / footer | Tombol "Learn more", link "VIEW ALL REVIEWS ON RIVERMART", link "FIND STORE", item nav header, link footer | Elemen yang sama, diberi data-dead (tidak melakukan apa-apa saat diklik) | Tidak ada — efek klik BELUM TERAMATI di situs asli | Low |
| 7 | Homepage | Lebah mengikuti kursor | Grafik lebah kecil di posisi kursor, tampak mengikuti kursor | Penanda lebah kecil (lingkaran kuning bertuliskan "bee") mengikuti kursor via JavaScript | Tidak ada — penanda lebah adalah implementasi, bukan foto asli | Low |
| 8 | Products | Hero atas | Foto lebah dengan H1 "TRACE ITS SWEET JOURNEY TO YOU" / "Loom & Field BEE RAW Loom & Field" | Panel deskriptif "[foto lebah]" + H1 dan H3 yang sama | gunakan mockup atau gambar generated sebagai pengganti foto
| 9 | Homepage | Loader | Loader kuning "GATHERING NECTAR... 100%" + "GET READY FOR REAL HONEST Loom & Field™." dengan garis lebah samar | Loader kuning dengan teks yang sama + garis lebah samar (panel deskriptif), memudar setelah 1,2 detik (implementasi, bukan durasi teramati) | Tidak ada — durasi di build adalah implementasi, bukan klaim durasi asli | Low |

## Batasan yang jujur

- Foto asli (botol madu, lebah di sarang madu, foto lebah di hero Products) berhak cipta dan tidak bisa disalin mentah — diganti panel deskriptif dan dicatat di atas (No. 1, 2, 3, 8).
- Tidak ada harga yang ditampilkan di situs asli — tidak ada harga yang dikarang di build.
- Modal tidak pernah terlihat di layar — tidak diwujudkan di build (No. 5).
- Tablet dan mobile: not verified.
