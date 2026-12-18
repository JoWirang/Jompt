# Laporan Beda — Bramble Labs Craft (gabungan No. 363)

Perbandingan antara situs asli (laporan inspeksi batch 33 addendum Env 2 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Bilah navigasi melayang: logo "Bramble Labs Craft" kiri, "Agenda", "About", "Rent" tengah-kiri, "Instagram", "Newsletter" kanan; semua pil-pil terpisah berlatar gelap tembus pandang; teks putih kecil tebal sedang | Sama, verbatim; pil berlatar abu-abu gelap solid (bukan tembus pandang — build tidak memakai nilai transparansi); "About" membuka tampilan About, "Agenda" menampilkan beranda, "Rent", "Instagram", "Newsletter" data-dead | Tidak |
| 2 | Homepage | Hero | Latar hitam pekat layar penuh dengan monogram raksasa putih "SM" di tengah; pemuatan pertama layar hitam hingga 15 detik, reload hitam ~5 detik sebelum konten tampil | Latar hitam layar penuh dengan "SM" putih raksasa di tengah; konten tampil langsung tanpa layar hitam (jeda render bukan animasi loader) | Tidak |
| 3 | Homepage | Kartu agenda 1 | Foto luar ruang (rumput hijau, struktur putih, bangunan) + monogram hitam raksasa "SM" + teks di tengah: "SLAM JAM PRESENTS" / "FUTURES" / "FUTURE DAYS — DAYS OF FUTURE PAST, PRESENT, AND YET TO COME" / "On view until 20.12.2025"; seluruh kartu tautan | Sama, verbatim; foto diganti blok placeholder netral; monogram "SM" hitam raksasa + teks di tengah; kartu tautan data-dead | Tidak |
| 4 | Homepage | Kartu agenda 2 | Foto interior galeri putih (lukisan biru dan oranye, karya merah di lantai) + monogram hitam raksasa + teks: "SLAM JAM" / "ARTIFACT" / "THE NEW SLAM JAM FLAGSHIP STORE" / "Open now"; seluruh kartu tautan | Sama, verbatim; foto diganti blok placeholder netral; kartu tautan data-dead | Tidak |
| 5 | Homepage | Kartu agenda 3 | Foto interior galeri (dinding putih, karya-karya di dinding, kursi) + monogram hitam raksasa + teks: "MARIOTTO" / "CARNEVALE" / "A MISCHIEVOUS CELEBRATION OF THE EVERYDAY" / "On view until 16.11.2025"; seluruh kartu tautan | Sama, verbatim; foto diganti blok placeholder netral; kartu tautan data-dead | Tidak |
| 6 | Homepage | Scroll | Foto kartu bergeser vertikal ke atas di belakang monogram "SM" yang tetap di tengah layar; teks kartu tetap di tengah; gerakan mengikuti scroll | Sama — JS scroll listener menggeser foto di belakang monogram yang tetap di tengah; tanpa durasi | Tidak |
| 7 | Homepage | Hover navigasi | Pil berubah abu-abu gelap tembus pandang + teks putih menjadi abu-abu muda terang + teks hitam, seketika tanpa gerakan | Sama — perubahan warna seketika, tanpa transisi CSS | Tidak |
| 8 | Homepage | Hover kartu agenda 1 | Tidak ada perubahan visual | Sama — tidak ada efek hover pada kartu | Tidak |
| 9 | Homepage | Footer | "Reserved Area" dan "Cookie Policy" di kiri bawah, teks putih kecil di atas latar hitam | Sama, verbatim; keduanya tautan data-dead | Tidak |
| 10 | Homepage | Cookie banner | Banner melayang di tengah bawah: "We use cookies." (kata "cookies." bergaris bawah) / "Reject" / "Accept"; muncul selama seluruh pengamatan | Tidak ada di build — teks hanya di §12 spesifikasi | Tidak |
| 11 | About | Teks | Paragraf panjang verbatim, "Since 2026, the storefront Artifact hosts the Slam Jam flagship store.", "Bramble Labs Craft", "Via Achille Bramble Labs Craft 7", "20129 Milano", "The space is open by appointment from Monday to Friday.", "10 AM – 6 PM", "To book your visit, please email: hello@bramblelabscraft.example", "Click here for rental inquiries", "Art direction and graphic design: Kasper-Florio with Giovanni Murolo", "Website: Giga Design Studio", "Reserved Area", "Cookie Policy" | Sama, verbatim, sebagai tampilan kedua di file yang sama (klik "About" menampilkannya; logo kembali ke homepage); "Click here for rental inquiries" data-dead | Tidak |
| 12 | About | Peta | Peta Google gelap tertanam di tengah halaman, dengan label jalan dan teks antarmuka peta; saat dimuat tampil busur kecil berputar + "Caricamento in corso…" | Blok placeholder gelap netral tanpa teks peta; tanpa indikator pemuatan | Tidak — teks antarmuka peta hanya di §12; indikator pemuatan bukan animasi konten |
| 13 | About | Foto | Dua foto interior galeri berdampingan di bawah peta | Dua blok placeholder netral berdampingan | Tidak |
| 14 | About | Navigasi | Klik pertama "About" tidak berpindah (hanya pil tersorot); klik kedua baru berpindah ke /about/ | Satu klik langsung membuka tampilan About | Tidak — perilaku browser, bukan desain situs |
| 15 | Semua | Animasi | Hanya gerakan scroll-linked yang terverifikasi (§8A 1/5); render awal, hover, dan indikator pemuatan peta BELUM TERAMATI | Hanya gerakan scroll-linked yang diimplementasikan; sisanya statis | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto tiga kartu agenda dan dua foto halaman About: build memakai blok placeholder netral — tidak ada aset eksternal dan tidak ada gambar yang dipakai di build.
- Peta Google di halaman About: build memakai blok placeholder gelap netral tanpa teks; teks antarmuka peta ("Hotel Calimala Milano", "Google", "Termini", dsb.) hanya ada di §12 spesifikasi.
- Banner cookie ("We use cookies." / "Reject" / "Accept"): tidak pernah direplika di build; teksnya hanya di §12 spesifikasi.
- Jeda render awal (layar hitam hingga 15 detik pemuatan pertama, ~5 detik reload): jeda aplikasi, bukan animasi loader — build menampilkan konten langsung.
- Pil navigasi tembus pandang: build memakai latar abu-abu gelap solid karena build tidak memakai nilai transparansi (tanpa rgba).
- Nilai CSS terminal (fpFadeInDown .3s, plyr-fade-in .3s, plyr-popup .2s, plyr-progress 1s, swiper-preloader-spin 1s, transisi .2s/.3s): berasal dari library vendor atau tidak dapat dipetakan pasti ke animasi yang teramati — tidak dipakai di build; semua durasi §8A tetap "tidak tercatat".
- Halaman Rent tidak diamati — tidak dibangun. Tautan "Rent", "Instagram", "Newsletter", "Reserved Area", "Cookie Policy", dan "Click here for rental inquiries" adalah tautan data-dead di build.
- Klik pertama "About" yang tidak berpindah halaman adalah perilaku yang teramati di browser, bukan desain situs — tidak direplika di build.
