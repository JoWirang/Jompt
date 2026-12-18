# Laporan Beda — Civic Academy North (gabungan No. 548)

Perbandingan antara situs asli (laporan inspeksi batch 70) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — logo sponsor + logo kiri atas | Blank pada load pertama, ter-render pada load kedua | Logo sponsor tampil sebagai teks sejak awal; keadaan blank load pertama tidak direplika | Tidak — pemuatan gambar, bukan gerakan terverifikasi (§8A BELUM TERAMATI) |
| 2 | Homepage | Hover — pill "Register" | Di-hover 2×; tidak ada perubahan terlihat yang tertangkap | Hover tidak mengubah apa pun | Tidak — gerakan tidak teramati |
| 3 | Homepage | Hero | Ilustrasi garis tangan (matahari, awan, Harbor Bridge, skyline, pepohonan) di atas gradien merah muda pucat ke peach; tanggal "5/30 – 6/5 2026"; headline "Civic Academy North"; subheading "A week of experiences bringing together the tech community in the heart of Harbor City."; tombol "See event schedule" | Dibangun apa adanya; ilustrasi diganti placeholder berlabel "[GAMBAR] Ilustrasi hero ..." | Tidak — ilustrasi asli adalah aset gambar |
| 4 | Homepage | Strip sponsor | Bar hitam; logo terbaca pada load kedua: Beaconfield, Triad Ventures, Cardwell, K22, Keystone \| Ember, Upper Deck, Wingform, TICKR, Plain Metrics, hopwise, Drover, Thesite, wren, SAGE, cowork co, +more | Nama sponsor dibangun sebagai teks putih di bar hitam | Tidak — stand-in teks, didisclose di §11 |
| 5 | Homepage | Strip sponsor — satu logo merah | Tidak terbaca di screenshot | Tidak dibangun | Tidak — tidak teramati |
| 6 | Homepage | About | "About" / "What it's all about"; "Learning", "Building", "Connecting" beserta tiga paragrafnya | Dibangun apa adanya | Tidak |
| 7 | Homepage | FAQ | Tujuh pertanyaan, semuanya tertutup; jawaban tidak terlihat; ikon "+" di kanan tiap baris masih loading/blank | Tujuh pertanyaan dibangun sebagai baris teks tanpa ikon "+" | Tidak — jawaban tidak teramati; ikon "+" blank, tidak dibangun |
| 8 | Homepage | Panel Hosting | "Hosting"; "How do I host an event?"; "How do I get my event listed on the website?"; teks pengantar; "Apply to host"; "Have questions? Send us a message" / "Contact us" | Dibangun apa adanya sebagai panel hitam | Tidak |
| 9 | Homepage | Footer | "CAN" / "Designed by Wingform" / "© Civic Academy North 2022" / ikon social tanpa label | Dibangun apa adanya; ikon social sebagai placeholder teks "[Ikon social]" | Tidak |
| 10 | Homepage | Harga | Tidak ada harga tiket atau acara yang ditampilkan | Tidak ada harga di build | Tidak |
| 11 | Schedule (eksternal) | Halaman jadwal Civic Academy North | URL civicacademynorth.example dalam sesi ini menampilkan "404 · Page Not Found" | Tidak dibangun (URL saja, §9) | Tidak — halaman kedua eksternal, tidak dibangun |
| 12 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Ilustrasi hero dan logo sponsor asli: aset gambar; build memakai placeholder berlabel dan nama sponsor sebagai teks.
- Ikon "+" FAQ: masih loading/blank di screenshot; tidak dibangun.
- Jawaban FAQ: tidak terlihat (semua tertutup); tidak dikutip dan tidak dibangun.
- Satu logo merah di strip sponsor: tidak terbaca di screenshot; tidak dibangun.
- Halaman Schedule (Civic Academy North): eksternal, tidak dibangun; dalam sesi ini tautan itu menampilkan "404 · Page Not Found".
- Tanggal "5/30 – 6/5 2026": dikutip dari screenshot; di HTML mentah tanggal itu 0× (di-render JS) — dicatat di §11, bukan blokir.
- Durasi terminal 50–500ms adalah token tema UI-kit (transisi generik), bukan durasi animasi spesifik; tidak dipakai sebagai durasi §8A dan tidak dipakai sebagai gerakan di build — hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
- Build sepenuhnya statis: §8A 0/2, tidak ada gerakan terverifikasi.
