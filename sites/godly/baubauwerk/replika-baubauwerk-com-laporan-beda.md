# Laporan Beda — Note & Type Press (gabungan No. 382)

Perbandingan antara situs asli (laporan inspeksi batch 37 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Home" / mark Note & Type Press kiri; "Work", "Services", "Studio", "Contact" tengah; "Request proposal" kanan; "DE" paling kanan | Sama, verbatim | Tidak |
| 2 | Homepage | Dropdown nav | Hover Work/Services/Studio/Contact membuka panel dropdown hitam; Work: Branding, Print Design, Website Design, WordPress Development; Services: sama + WordPress Support & Hosting; Contact: Contact, Get in touch | Sama untuk Work/Services/Contact; transisi memakai nilai terukur CSS 880 ms + delay 60 ms; dropdown "Studio" TIDAK dibangun (isinya tidak tercatat) | Tidak — isi panel Studio tidak tercatat, tidak dikarang |
| 3 | Homepage | Hero | Kata ilustrasi besar "WERK" + "We help brands, products and people tell their stories beautifully." | Teks "WERK" besar + kotak placeholder netral bernuansa warna ilustrasi; baris pengantar sama verbatim | Tidak — ilustrasi adalah gambar, diganti placeholder netral |
| 4 | Homepage | Grid karya | "Selected work" + grid thumbnail; judul teridentifikasi: Izaio, JPEOPLE, L'ORÉAL, The World is a Stage, JPEOPLE Studio; urutan tag panjang tercatat datar di §5 spesifikasi | Kartu untuk 5 judul teridentifikasi; kartu Izaio memakai 7 tag yang langsung mengikutinya; tag setelah "JPEOPLE Studio" tidak dipasangkan (tidak terverifikasi) | Tidak — penugasan tag ke proyek tidak dikarang |
| 5 | Homepage | Hover thumbnail | Thumbnail yang di-hover opaque penuh + lebih besar + bayangan, thumbnail lain memudar pucat (hanya keadaan akhir tertangkap) | Sama sebagai keadaan akhir; transisi memakai nilai terukur CSS 380 ms + delay 60 ms | Tidak — status §8A tetap BELUM TERAMATI (hanya keadaan akhir yang teramati) |
| 6 | Homepage | Hover ilustrasi WERK | Hover 2×: tidak ada perubahan terlihat | Tidak ada efek hover di build (statis) | Tidak — kandidat 1,6 detik dari CSS tidak terkonfirmasi visual, tidak dipakai |
| 7 | Homepage | Sorotan Izaio | Gambar besar + "Izaio", "New brand identity for the creative studio of Berlin's leading model agency IZAIO.", paragraf panjang, "See project" | Sama, verbatim; gambar diganti kotak placeholder netral | Tidak |
| 8 | Homepage | Blog | "Blog" + 5 artikel (judul, tanggal, kutipan) + "View all articles" | Sama, verbatim | Tidak |
| 9 | Homepage | Footer | Footer hitam: "Contact", alamat, jam, menu, layanan | Sama, verbatim | Tidak |
| 10 | Homepage | Load | Load pertama kosong putih ~5 detik, lalu konten muncul | Konten tampil langsung, tanpa jeda | Tidak — jeda load digerakkan JS, tidak ada durasi CSS yang cocok |
| 11 | Homepage | Banner cookie | "We use cookies to offer you the best possible user experience." / "OK" / "DECLINE" / "PRIVACY POLICY" / "→", menempel di bawah | TIDAK ada di build | Tidak — banner cookie hanya §12 |
| 12 | Halaman kedua | Izaio | https://notetypepress.example — teks lengkap verbatim termasuk kalimat terpotong "We knew IZAIO from our" / "JPEOPLE" / "days...", galeri + tombol galeri kecil tanpa nama, "Next" | Sama sebagai tampilan dalam file (dibuka lewat "Izaio" / "See project", kembali lewat "Home"); kalimat terpotong direplika seperti tampil; tombol galeri dibangun kosong tanpa label; "Next" data-dead | Tidak |
| 13 | Semua | Scroll | Section/gambar muncul saat masuk viewport, tanpa gerakan terukur | Konten tampil langsung tanpa animasi reveal | Tidak — tidak ada gerakan terukur |

## Yang tidak bisa direplika (dan kenapa)

- Ilustrasi hero "WERK" dan thumbnail karya fotografis: diganti kotak placeholder netral — gambar asli tidak bisa dipakai di file mandiri. Satu thumbnail oranye yang kuat tercatat di laporan tetapi tidak dapat dipasangkan ke proyek tertentu, jadi semua thumbnail memakai placeholder netral yang sama.
- Isi panel dropdown "Studio": tidak tercatat di laporan — tidak dikarang dan tidak dibangun.
- Penugasan tag grid ke proyek: urutan tag setelah "JPEOPLE Studio" tercatat datar di §5 spesifikasi — penugasan ke tiap proyek tidak terverifikasi, jadi tidak dipasangkan di build.
- Banner cookie: teksnya hanya §12, tidak direplika di build.
- Kandidat hover ilustrasi "WERK" 1,6 detik dari CSS: observasi mencatat tidak ada perubahan — nilai itu hanya tercatat di section INSPEKSI TERMINAL pada prompt final; durasi §8A #3 tetap "tidak tercatat" dan build statis untuk ilustrasi itu.
- Aturan 1 detik pada `.c-portfolio-item__img`: kelas itu muncul 0× di homepage (halaman detail, bukan grid) — tidak dipakai.
- Load ~5 detik (layar putih kosong lalu konten muncul) tidak direplika sebagai jeda — tidak ada durasi CSS yang cocok (digerakkan JS).
- Kelas Motion UI 500 ms adalah default pustaka; pemakaiannya di homepage tidak terkonfirmasi — tidak dipakai untuk §8A.
- Durasi §8A #1 (880 ms) dan #2 (380 ms) adalah nilai terukur CSS, bukan durasi terverifikasi visual — keduanya dipakai di build sebagai transisi, tetapi status §8A tetap BELUM TERAMATI karena pengamatan visual hanya menangkap keadaan akhir.
