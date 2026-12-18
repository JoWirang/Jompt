# Laporan Beda — Lina Bergstrom Prime (gabungan No. 561, DPS #361)

Perbandingan antara situs asli (laporan inspeksi batch 73) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — teks muncul setelah halaman putih kosong | Halaman putih kosong hanya menampilkan logo, lalu teks biru muncul setelah tunggu ~10 detik (load lambat) | Teks tampil sejak awal; keadaan putih kosong + jeda ~10 detik tidak direplika | Tidak — load lambat, bukan gerakan terverifikasi (§8A BELUM TERAMATI) |
| 2 | Homepage | Scroll — logo fixed menumpuk teks | Teks bergulir normal, logo tetap di kiri atas dan menumpuk teks (kata "The" lewat di belakangnya) | Logo memakai posisi fixed di kiri atas; teks lewat di bawahnya saat scroll | Tidak — elemen fixed, bukan animasi (§8A BELUM TERAMATI) |
| 3 | Homepage | Hover — link newsletter dan nama | Di-hover 2×; tidak ada perubahan terlihat | Hover tidak mengubah apa pun | Tidak — gerakan tidak teramati |
| 4 | Homepage | Reload | Pemuatan lambat sama seperti load pertama | Tidak direplika (sama seperti baris 1) | Tidak — §8A BELUM TERAMATI |
| 5 | Homepage | Paragraf intro + newsletter + buku | "Hello, my name is Lina Bergstrom Prime I am an engineering leader with a passion for solving complicated problems with innovative concepts." / "I am writing one of the fastest growing newsletters for engineers and engineering leaders called Engineering Leadership newsletter (200k+ subscribers)." / "I have written a Bestselling book called The Multiplier Mindset published by O'Reilly" | Dibangun verbatim apa adanya | Tidak |
| 6 | Homepage | Paragraf Fractional / Interim CTO | "I am helping people and teams / companies to thrive with Fractional / Interim CTO roles and tech adv" — terpotong di tengah kata di screenshot | Dibangun apa adanya sampai kata yang terlihat ("tech adv"), tanpa dilengkapi | Tidak — kelanjutan tidak teramati (§12) |
| 7 | Homepage | Baris kontak | "For inquiries and more info, reach out to hello@linabergstromprime.example" | Dibangun verbatim | Tidak |
| 8 | Homepage | Tautan kanan | "LINKEDIN" / "NEWSLETTER" / "WORK WITH ME" / "GITHUB" / "TWITTER/X" | Dibangun verbatim sebagai tautan statis (tautan NEWSLETTER tidak membuka halaman eksternal di build) | Tidak — halaman kedua eksternal, tidak dibangun |
| 9 | Homepage | Logo | Kotak biru bergaris luar dengan garis datar merah pendek, kiri atas | Dibangun sebagai kotak bergaris biru dengan garis merah (CSS, tanpa gambar) | Tidak |
| 10 | Homepage | Footer | Tidak teramati di screenshot | Tidak ada di build | Tidak — tidak teramati (§12) |
| 11 | Halaman kedua | Newsletter Substack + overlay subscribe | Eksternal (newsletter.eng-leadership.com); overlay "Weekly newsletter for becoming a great engineering leader!" dst., ditutup via "No thanks"; lalu "Engineering Leadership", "Big News! "The Multiplier Mindset" Now Available Everywhere 🎉", dst. | Tidak dibangun | Tidak — halaman eksternal, didokumentasikan di §9 saja |
| 12 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Load lambat ~10 detik (halaman putih kosong lalu teks muncul): keadaan pemuatan, bukan gerakan terverifikasi; build menampilkan teks sejak awal.
- Footer dan baris kredit bawah: tidak teramati / tidak terbaca di screenshot; tidak dibangun.
- Kelanjutan paragraf keempat setelah "tech adv": terpotong di screenshot; tidak dilengkapi.
- Halaman kedua newsletter (Substack, eksternal) beserta overlay subscribe-nya: didokumentasikan di §9 saja, tidak dibangun.
- Class animasi CSS `.animated` 1s / `.fadeIn*` 1s ease ada di CSS situs, tapi 0× dipakai di JS bundle dan tanpa bukti pemakaian pada teks intro — tidak dipetakan ke §8A (lihat section INSPEKSI TERMINAL pada prompt final); §8A tetap 0/4 dengan semua durasi "tidak tercatat".
