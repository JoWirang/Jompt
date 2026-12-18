# LAPORAN BEDA — REPLIKA Mateo Cruz Works (mateocruzworks.example)

- Nomor gabungan: 280
- URL asli: https://mateocruzworks.example
- Tanggal observasi: Jumat 27 November 2026

Tabel ini mencatat setiap perbedaan antara replika (index.html) dan situs asli, sesuai laporan inspeksi batch 16.

| No. | Aspek | Situs asli (dari laporan) | Replika | Alasan / catatan |
| 1 | Preloader | Load awal: layar hitam ±5 detik lalu hero muncul. Reload: loading screen "Mateo Cruz Works" biru terang dengan goresan putih digambar melintasinya, lalu hero setelah ±5 detik | Preloader tampil saat load (huruf "Mateo Cruz Works" biru + goresan putih SVG yang digambar), lalu menghilang | Waktu tampil di build adalah placeholder (durasi asli "tidak tercatat"); urutan tampil (preloader → hero) mengikuti laporan |
| 2 | Coretan biru hero | Digambar/bergerak saat load; posisi dan ukuran berbeda antar load (load kedua lebih besar, posisi berbeda) | Satu bentuk coretan SVG biru yang digambar saat load (stroke draw) | Bentuk pasti coretan tidak tercatat; posisi/ukuran antar load tidak bisa direplika persis |
| 3 | Layar hitam lalu hero muncul | Load pertama: layar hitam ±5 detik, lalu hero muncul (tanpa gerakan yang dideskripsikan) | Tidak ada penundaan hitam sebelum hero di build (preloader yang tampil) | §8A No. 2 BELUM TERAMATI — kemunculan tanpa gerakan yang dideskripsikan, jadi tidak dibuat sebagai animasi |
| 4 | Menu full-screen | Panel biru terang bergeser/menyapu masuk saat "MENU" diklik; coretan putih menyapu tautan dan sebagian menghapusnya di tengah transisi; klik tautan menyapu panel pergi ke samping | Panel biru bergeser masuk/keluar dengan transform; coretan putih SVG menyapu saat transisi | Durasi asli "tidak tercatat"; nilai di build adalah placeholder |
| 5 | Band highlight layanan | Band biru terang menempel pada satu baris layanan dan berpindah baris saat halaman di-scroll | Band biru berpindah baris mengikuti posisi scroll (JS) | Kecepatan kini terukur 150ms cubic-bezier(.39,.575,.565,1) (dari CSS via inspeksi terminal); posisi pasti tetap tidak tercatat; perilaku di build adalah pendekatan |
| 6 | Daftar layanan | Daftar berulang lima kali di page text | Ditampilkan satu set (7 baris) | Apakah pengulangan tampil sebagai daftar visual panjang atau hanya di DOM tidak tercatat; dicatat di §12 |
| 7 | "WEBSITES & SOCIAL MEDIAS" | Satu pengulangan di page text berbunyi "WEBSITES & SOCIAL MEDIAS" (dengan "S") | Di build dipakai "WEBSITES & SOCIAL MEDIA"; varian dicatat di §12 | Kedua ejaan dicatat apa adanya di spesifikasi |
| 8 | Foto karya / portrait | Foto full-colour asli (tile karya, foto Glenmere merah, portrait tim) | Placeholder berlabel per foto | Tidak ada gambar asli di build |
| 9 | Teks Glenmere terpotong | "…introducing the beloved beer to a new generatio…" [cut off in view] | Dikutip hanya sampai titik potong | Lanjutan tidak dilengkapi |
| 10 | Hover tile Work | Di-hover 2×, tidak ada perubahan terlihat | Tidak ada efek hover pada tile | Sesuai §8A No. 8 (BELUM TERAMATI) |
| 11 | Fade/slide saat scroll | Tile Work dan section fade/slide in saat masuk viewport | Fade/slide via IntersectionObserver | Durasi asli "tidak tercatat"; nilai di build adalah placeholder |
| 12 | Form footer | Field "Email" + pernyataan privasi (tidak diisi) | Field tampil; tidak mengirim ke mana pun | Form tidak diisi saat observasi |
| 13 | Warna | Hitam, putih, biru terang, merah (Glenmere) | Warna bernama standar CSS yang paling dekat (tanpa kode hex) | Tidak ada kode hex yang dipublikasikan situs |
| 14 | Tipografi | Headline kapital sangat besar condensed dengan baris ringan/tebal bergantian; logo script tulisan tangan | Keluarga generik sans-serif / serif; logo memakai gaya script generik (cursive) | Tidak ada nama font yang tercatat; logo script adalah pendekatan generik, bukan font bernama |
| 15 | Responsif | Hanya diukur di satu ukuran desktop | Satu layout desktop | Perilaku di ukuran lain "not verified" |
