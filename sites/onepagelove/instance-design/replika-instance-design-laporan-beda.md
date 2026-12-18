# Laporan Beda — Sable & Co Systems Design (gabungan No. 552)

Perbandingan antara situs asli (laporan inspeksi batch 71) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Scroll — galeri portofolio dan seksi-seksi | Layout galeri bergeser antar langkah scroll; seksi-seksi masuk ke pandangan | Tiga mockup tampil satu per satu mengikuti posisi scroll (3 langkah sama besar sepanjang track hero — stand-in, pemetaan langkah tidak terukur); tanpa durasi | Tidak — mekanisme scroll-driven, durasi "tidak tercatat" (§8A Terverifikasi) |
| 2 | Homepage | Hover — tombol pink "Book an intro call" | Di-hover 2×; tidak ada perubahan terlihat | Hover tidak mengubah apa pun | Tidak — gerakan tidak teramati (§8A BELUM TERAMATI) |
| 3 | Homepage | Load | Layout sama pada kedua load | Tampil statis sejak awal; tidak ada efek load | Tidak — gerakan tidak teramati (§8A BELUM TERAMATI) |
| 4 | Homepage | Hero + galeri | Headline "Your product design partner — to transform your product ideas into modern, clean & functional design."; galeri mockup aplikasi HP (pink pucat, biru pucat, teal) | Headline dibangun apa adanya; galeri memakai 3 placeholder berlabel, satu per warna mockup yang teramati | Tidak — gambar asli adalah aset gambar; jumlah gambar galeri tidak tercatat di laporan |
| 5 | Homepage | Mockup HP "9:41" | "9:41" tampil di mockup HP sebagai teks gambar statis | Ditulis sebagai teks statis di dalam placeholder mockup pertama | Tidak — teks gambar statis, bukan jam live |
| 6 | Homepage | Layanan | 4 kartu: "Mobile app design", "Web app design", "Framer website", "Design audit", masing-masing dengan satu kalimat | Dibangun apa adanya sebagai grid 4 kartu | Tidak |
| 7 | Homepage | Audiens | "Who do we work with?" — "Early-stage founders", "In-house design teams", "Software agencies" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Harga | Subscription "$2,299 / month"; Project "From $6,299"; "Prices are displayed in USD. Parity pricing is available for Malaysia-based startups & businesses." | Dibangun apa adanya sebagai dua kartu harga | Tidak |
| 9 | Homepage | Who's behind Sable & Co Systems? | Judul terlihat; isi sebagian terpotong di screenshot dan tidak dilengkapi | Hanya judulnya yang tampil, tanpa isi | Tidak — isi terpotong, tidak boleh dilengkapi |
| 10 | Homepage | Questions (FAQ) | 6 pertanyaan terdaftar; jawaban tidak dibuka | Daftar 6 pertanyaan saja, tanpa jawaban dan tanpa interaksi accordion | Tidak — jawaban tidak teramati (§12) |
| 11 | Homepage | Tombol chat kanan-bawah | Tombol chat duduk di kanan bawah; panel tidak dibuka | Tidak ada tombol chat di build | Tidak — chat widget tidak pernah dibangun (§12) |
| 12 | Booking (eksternal) | "Book an intro call" | Membuka Google Calendar: "Gaddafi Rusli" / "Sable & Co Systems Design - Intro call" / "30 min appointments" / "(GMT+03:00) Arabian Standard Time - Riyadh" / "No availability during these days" | Tombol adalah tautan mati (data-dead); halaman booking TIDAK dibangun sebagai view di build | Tidak — halaman eksternal, didokumentasikan saja (§9) |
| 13 | Homepage | Footer | "© 2024 Sable & Co Systems. All rights reserved" | Dibangun apa adanya | Tidak |
| 14 | Semua | Cookie modal / pop-up | Tidak ada yang terlihat menutupi halaman | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar-gambar portofolio asli: aset gambar; build memakai placeholder berlabel (3 placeholder, satu per warna mockup yang teramati; jumlah gambar galeri tidak tercatat di laporan).
- Jawaban FAQ: accordion tidak dibuka saat observasi; build hanya menampilkan daftar pertanyaan.
- Isi "Who's behind Sable & Co Systems?": sebagian terpotong di screenshot; build hanya menampilkan judulnya.
- Panel chat: tombol chat tidak dibuka; chat widget tidak pernah dibangun.
- Halaman booking Google Calendar: eksternal; didokumentasikan di §9 saja dan tidak dibangun sebagai view — tombol di build adalah tautan mati (data-dead).
- NOL durasi terukur di CSS situs ini; konfigurasi spring JS framer-motion (stiffness 400 / damping 30) bukan durasi detik dan tidak dipakai di build — §8A baris scroll tetap "tidak tercatat".
