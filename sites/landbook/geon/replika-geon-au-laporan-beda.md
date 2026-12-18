# LAPORAN BEDA — REPLIKA Cinder Press One (cinderpressone.example)

- Nomor gabungan: 279
- URL asli: https://cinderpressone.example
- Tanggal observasi: Jumat 27 November 2026

Tabel ini mencatat setiap perbedaan antara replika (index.html) dan situs asli, sesuai laporan inspeksi batch 16.

| No. | Aspek | Situs asli (dari laporan) | Replika | Alasan / catatan |
| 1 | Headline hero saat load | Load awal dan reload: layar taupe polos, headline "SHAPING EXTRAORDINARY FOR 20 YEARS" tidak terlihat; headline baru terlihat belakangan saat menu dibuka, sebagian tertutup panel menu | Headline ditampilkan normal sejak awal | Keterlambatan kemunculan saat observasi tidak terverifikasi perilakunya (kemungkinan fade-in lambat atau hero video yang tidak ter-render); dicatat di §12, bukan direplika sebagai perilaku |
| 2 | Gambar/video hero | Area besar tetap persegi panjang abu-abu gelap polos di screenshot | Placeholder berlabel "[Area gambar/video hero — tidak ter-render saat observasi]" | Isi sebenarnya tidak tercatat; kemungkinan masalah render lingkungan observasi |
| 3 | Gambar besar Our Story | Cover video/gambar tidak ter-render (persegi abu-abu gelap) | Placeholder berlabel | Sama seperti No. 2 |
| 4 | Foto-foto section | Foto gedung, interior pusat perbelanjaan, jalan saat senja | Placeholder berlabel per foto | Tidak ada gambar asli di build |
| 5 | Panel menu | Panel setinggi layar penuh bergeser masuk dari kanan saat "MENU" diklik; bergeser pergi saat tautan dipilih/ditutup | Panel yang sama, bergeser masuk/keluar dengan transform; daftar menu + SOCIALS + "© Cinder Press One,2026" | Durasi geser asli 850ms ease (terukur dari CSS via inspeksi terminal); nilai di build adalah placeholder |
| 6 | Carousel Services | Kontrol "<" dan ">" ada; "<" disabled pada tampilan yang diambil; tidak ada perpindahan slide yang teramati | Kontrol tampil; "<" disabled; tombol tidak memindahkan slide | Sesuai §8A No. 6 (BELUM TERAMATI) |
| 7 | Carousel Leadership | Kontrol "<" dan ">" ada; kartu portrait + nama + jabatan + "VIEW PROFILE"; tidak ada perpindahan slide yang teramati | Kontrol tampil; kartu leadership memakai placeholder berlabel (nama dan jabatan tidak terbaca di laporan) | Nama/jabatan tidak tercatat di laporan; tidak dikarang |
| 8 | Dua judul artikel "LATEST ARTICLES" | Judul tidak terbaca di screenshot | Dua tile placeholder berlabel "[Judul artikel tidak terbaca di screenshot]" | Judul tidak dikarang |
| 9 | Teks terpotong | Beberapa kalimat terpotong di tampilan ("...build outstanding destinations that", "...high functionalit", "...has been a strong, consi", "...social expec") | Dikutip hanya sampai titik potong, ditandai [cut off in view] | Lanjutan tidak dilengkapi |
| 10 | Form enquiry | Field-field lengkap + "Submit" (tidak diisi) | Field tampil sebagai label; tidak mengirim ke mana pun | Form tidak diisi saat observasi |
| 11 | Peta kontak | "LOCATION" dengan peta kontak | Label "LOCATION" + placeholder berlabel "[Peta kontak]" | Tidak ada peta asli di build |
| 12 | Fade/slide saat scroll | Section dan foto fade/slide in saat masuk viewport; blok teks "Larkfield & Co" sempat masih kosong sementara fotonya sudah terlihat | Fade/slide via IntersectionObserver | Durasi asli "tidak tercatat"; nilai di build adalah placeholder |
| 13 | Warna | Taupe-abu-cokelat, putih, abu-abu arang gelap, krem pucat | Warna bernama standar CSS yang paling dekat (tanpa kode hex) | Tidak ada kode hex yang dipublikasikan situs |
| 14 | Tipografi | Headline serif sangat besar warna krem pucat; label sans-serif polos | Keluarga generik serif / sans-serif | Tidak ada nama font yang tercatat |
| 15 | Responsif | Hanya diukur di satu ukuran desktop | Satu layout desktop | Perilaku di ukuran lain "not verified" |
