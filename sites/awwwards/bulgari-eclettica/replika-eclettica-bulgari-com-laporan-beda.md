# Laporan Beda — Alba Botanicals

- **URL:** https://albabotanicals.example (URL awal https://albabotanicals.example redirect ke URL final ini)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-25-lapa-awwwards (laporan-inspeksi-batch-25.md) + replika-eclettica-bulgari-com-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika halaman Alba Botanicals sebagai view utama + halaman Vipera Illusio sebagai view terpisah dalam satu file, dibuka lewat link "VIPERA ILLUSIO" di footer koleksi.
- Semua teks di build disalin verbatim dari laporan: layar loading ("ALVARRI" + "Alba Botanicals" + "Loading Experience"), gerbang "START EXPERIENCE", hero ("Alba Botanicals" + "ALVARRI" + "scroll to explore"), "Meaning of the Name", "Concept", "Craftsmanship", "DRAG TO EXPLORE", "VIEW THE FULL GALLERY", galeri, close-up gelang berlian + progress bar, dan seluruh halaman Vipera Illusio (layar loading sage-grey + teks tahap gerbang + 5 deskripsi gambar galeri).
- Kutipan Marta Ferroni dan footer "Explore the Collection" ditampilkan di build HANYA dengan catatan jelas bahwa keduanya hanya dari data halaman dan tidak tercapai secara visual (lihat baris 4 di bawah).
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Layar loading → gerbang | Layar loading magenta/plum, setelah beberapa detik berubah menjadi gerbang "START EXPERIENCE" | Loading tampil, lalu gerbang muncul via JS setelah 1,5 detik (durasi tidak tercatat di spek — jeda di build hanya aproksimasi presentasi, bukan klaim durasi asli) | Perilaku dipertahankan. |
| 2 | Foto-foto | Foto close-up wajah/leher dengan choker zamrud, adegan kuil, tangan memegang liontin emas, sketsa desain, foto perajin, close-up gelang berlian, foto-foto Vipera Illusio | Panel teks dengan deskripsi tiap foto | Tanpa aset eksternal; tidak ada foto yang dikarang. |
| 3 | Pan horizontal adegan kuil | Scroll vertikal menggerakkan pan horizontal adegan kuil; kartu teks meluncur masuk; galeri bergeser horizontal | Strip adegan kuil digeser horizontal via JS saat scroll; kartu teks dan galeri tampil sebagai blok | Perilaku pan dipertahankan secara aproksimasi. |
| 4 | Kutipan Marta Ferroni + footer "Explore the Collection" | HANYA DARI DATA HALAMAN — tidak tercapai secara visual setelah ~25 halaman scroll lagi; penempatan visualnya BELUM TERAMATI | Ditampilkan di build dengan kotak catatan kuning yang jelas ("HANYA DARI DATA HALAMAN — tidak tercapai secara visual") | Tidak disajikan sebagai seksi yang terlihat; teksnya verbatim dari data halaman. |
| 5 | Progress bar | Progress bar putih tipis di tengah bawah (pergerakannya BELUM TERAMATI) | Bar putih tipis statis di tengah bawah close-up gelang | Pergerakan tidak dikarang. |
| 6 | Ikon speaker, "DRAG TO EXPLORE", "VIEW THE FULL GALLERY" | Ada di halaman; efek klik/drag-nya BELUM TERAMATI | Ditampilkan; semua data-dead | Efek tidak dikarang. |
| 7 | "$" sendiri | Satu "$" muncul sendiri di data halaman tanpa jumlah — TIDAK ADA harga | Dicatat sebagai penanda di bawah hero ("tidak ada harga yang ditampilkan") | Tidak ada harga yang dikarang. |
| 8 | Halaman Vipera Illusio | Layar loading sage-grey + teks tahap gerbang + deskripsi gambar hero/galeri dari halaman; tidak ada teks body sebelum masuk | View terpisah dengan loading sage-grey, gerbang, hero, dan 5 deskripsi gambar galeri | Sesuai data halaman. |
| 9 | Link koleksi "SECRET GARDEN", "SELVA", "SCARF" | Hanya namanya yang terdaftar; isinya BELUM TERAMATI | Ditampilkan sebagai nama; semua data-dead | Isi tidak dikarang. |
| 10 | Warna | Layar loading magenta/plum (sage-grey di Vipera Illusio), adegan kuil krem pucat dan pink, kartu putih teks hitam | Nama warna CSS deskriptif saja (darkmagenta, plum, darkseagreen, mistyrose, pink, ivory, white, black, dimgrey, gainsboro, gold, lightyellow) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 11 | Harga | TIDAK ADA harga di mana pun | Tidak ada harga di build | Tidak dikarang. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA harga — tidak dikarang (hanya "$" sendiri yang dicatat sebagai penanda).
- TIDAK ADA isi halaman "SECRET GARDEN", "SELVA", "SCARF" (hanya namanya yang terdaftar) — tidak ditambahkan.
- TIDAK ADA teks body Vipera Illusio sebelum masuk — tidak ditambahkan.
- TIDAK ADA pergerakan progress bar — tidak dikarang.
- TIDAK ADA efek klik ikon speaker, drag "DRAG TO EXPLORE", dan klik "VIEW THE FULL GALLERY" — semua data-dead karena efeknya BELUM TERAMATI.
- TIDAK ADA banner cookie — tidak ditambahkan.
