# LAPORAN BEDA — REPLIKA Haven Supply Lab (havensupplylab.example)

- Nomor gabungan: 278
- URL asli: https://havensupplylab.example
- Tanggal observasi: Jumat 27 November 2026

Tabel ini mencatat setiap perbedaan antara replika (index.html) dan situs asli, sesuai laporan inspeksi batch 16.

| No. | Aspek | Situs asli (dari laporan) | Replika | Alasan / catatan |
| 1 | Area gambar/video kanan hero | Area besar di kanan hero; tetap hitam polos di screenshot pada kedua load, tidak ada gambar yang ter-decode | Placeholder berlabel "[Area gambar/video hero — tidak ter-render saat observasi]" | Isi sebenarnya area tersebut tidak tercatat di laporan; kemungkinan masalah render lingkungan observasi |
| 2 | Bar pengumuman | Berputar antar 4 pesan; pesan keempat terpotong "Haven Supply Lab IS HSA/FSA ELIGIBL" | Berputar antar 4 pesan dengan JS; pesan keempat tampil terpotong persis "Haven Supply Lab IS HSA/FSA ELIGIBL" | Pesan keempat tidak dilengkapi; kecepatan rotasi di build adalah 4000ms (terukur dari data-rotate-interval="4000" di HTML via inspeksi terminal) |
| 3 | Carousel review | Maju satu halaman saat "Next" diklik; "Next" disabled di akhir, "Previous" enabled; tidak loop | Dua halaman review; tombol "Previous"/"Next" dengan status disabled yang sama; tidak loop | Jumlah halaman di build adalah 2 (4 reviewer tercatat); pasangan nama–frasa per kartu tidak tercatat di laporan, jadi penempatan frasa per kartu adalah penempatan, bukan pasangan terverifikasi |
| 4 | Foto produk | Kartu produk memakai foto produk asli | Placeholder berlabel per kartu | Tidak ada gambar asli di build |
| 5 | Foto Press / Community / Blog | Foto dan logo outlet asli | Nama outlet sebagai teks; area foto diganti placeholder berlabel | Tidak ada gambar asli di build |
| 6 | Fade in saat scroll | Section dan kartu produk fade in saat masuk viewport | Fade in via IntersectionObserver (opacity + geser) | Durasi dan easing asli "tidak tercatat"; nilai di build adalah placeholder |
| 7 | Fade in halaman Collections | Halaman fade in dari teks sangat pucat saat pertama dibuka | View Collections memakai fade in dari teks pucat saat dibuka | Durasi asli "tidak tercatat"; nilai di build adalah placeholder |
| 8 | Frasa "Join 20,000+ people on a longevity journey with us." | Muncul 3× di page text | Ditampilkan 1× sebagai heading section "Our Community" | Pengulangan kemungkinan berasal dari DOM; dicatat di §12 |
| 9 | Hover navigasi "Shop" | Di-hover 2×, tidak ada perubahan terlihat | Tidak ada efek hover pada tautan navigasi | Sesuai §8A No. 5 (BELUM TERAMATI) |
| 10 | Kuis "Take the Quiz" | Tautan ada; isi kuis tidak dibuka | Tautan tampil sebagai tombol mati (data-dead) | Isi kuis tidak tercatat di laporan |
| 11 | Form "Join Haven Supply Lab" | Field "Email" + tombol "JOIN" | Field email + tombol "JOIN" tampil; tidak mengirim ke mana pun | Form tidak diisi saat observasi |
| 12 | Warna | Merah muda terang, hitam, hijau pucat-krem, ungu gelap-keplum, abu-abu | Warna bernama standar CSS yang paling dekat (tanpa kode hex) | Tidak ada kode hex yang dipublikasikan situs; warna di build adalah pendekatan bernama |
| 13 | Tipografi | Heading serif elegan ringan; isi sans-serif polos | Keluarga generik serif / sans-serif | Tidak ada nama font yang tercatat |
| 14 | Responsif | Hanya diukur di satu ukuran desktop | Satu layout desktop | Perilaku di ukuran lain "not verified" |
