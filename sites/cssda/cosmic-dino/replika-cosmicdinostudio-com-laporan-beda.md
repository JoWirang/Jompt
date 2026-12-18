# Laporan Beda — Type & Grid Prime (gabungan No. 939)

Perbandingan antara situs asli (laporan inspeksi batch 148) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Video hero | Frame berubah total dalam satu load (pemandangan gunung lebar → close-up robot emas berwajah merah muda); video benar-benar jalan | Area video berlabel + animasi frame (pergantian frame, 58 detik/putaran, autoplay + loop), BUKAN video asli | Tidak — §8A r1 Terverifikasi, durasi terisi dari terminal |
| 2 | Homepage | Video Scarygirl | Scene berbeda di posisi scroll berbeda, tanpa cek posisi sama | Area video berlabel statis | Tidak — §8A r2 BELUM; durasi 29 detik terminal DITOLAK sebagai fill oleh parent |
| 3 | Homepage | Carousel "Our Friends" | Nomor grup (dari 15) berbeda antar view jauh, tanpa cek posisi sama | Deretan logo statis (Ludo, Universal, Disney, Google, Toon2Tango, Curiosity, WildBrain, Warner Bros.), tanpa autoplay | Tidak — §8A r3 BELUM; speed 6 detik terminal DITOLAK sebagai fill oleh parent |
| 4 | Homepage | Header | Transparan di atas hero, lalu kuning solid saat scroll (colour swap, bukan gerak) | Header dibangun transparan di atas hero + kuning solid saat scroll (JS) | Tidak — §8A r4 BELUM |
| 5 | Homepage | Hover | "Get In touch" dan "Sign up →" tanpa perubahan terlihat | Dibangun tanpa efek hover khusus | Tidak — §8A r5 BELUM |
| 6 | Homepage | Kotak "Profits are up Down Under" | Tampil KOSONG di screenshot, tanpa teks terlihat | Dibangun kotak kosong; angka TIDAK dikutip | Tidak |
| 7 | Homepage | "Galaxies of Fun in Every Frame!" | Heading besar + gambar matahari, bulan, bintang, satelit | Dibangun apa adanya (placeholder gambar berlabel) | Tidak |
| 8 | Homepage | Scarygirl | "Scarygirl", "2023", "Watch Trailer", "Behind the scenes", "83% on Rotten Tomatoes", 7 penghargaan (6 Nominee, 1 Winner) | Dibangun apa adanya | Tidak |
| 9 | Homepage | Kutipan | Kutipan Brent Watts + kutipan Nathan Geppert | Dibangun apa adanya | Tidak |
| 10 | Homepage | Footer | "hello@typegridprime.example", "West End, QLD, Australia", "Let's Stay in Touch", "Email Address", "Sign up →", "Let's Get Social", "Facebook", "Instagram", "Linkedin", "Projects", "Our Story", "Services", "Join the Team", "Get in Touch", "Privacy Policy", "Terms & conditions", "© 2026 Type & Grid Prime", "Brand & Web proudly designed by: LINK." | Dibangun apa adanya | Tidak |
| 11 | Our Story | Halaman kedua | "Our Origin", paragraf pertama lengkap, paragraf kedua terpotong di tepi ("...we've strung") | Dibangun sebagai view kedua di file yang sama (top view); paragraf kedua ditampilkan terpotong | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video asli hero dan Scarygirl (§8A r1/r2): video asli tidak diunduh/dibangun; hero memakai area video berlabel + animasi frame 58 detik/putaran (r1 Terverifikasi), Scarygirl memakai area video berlabel statis (r2 BELUM).
- Video Scarygirl (§8A r2, BELUM): durasi 29 detik TERPETAKAN di terminal — DITOLAK sebagai fill oleh parent; build statis + §11.
- Carousel "Our Friends" (§8A r3, BELUM): speed 6 detik TERPETAKAN di terminal — DITOLAK sebagai fill oleh parent; build memakai deretan logo statis + §11.
- Header (§8A r4, BELUM): colour swap transparan→kuning solid saat scroll, bukan gerak; transition latar default 0,3 detik terminal-only.
- Kotak "Profits are up Down Under" (§11): tampil kosong di screenshot; angka TIDAK dikutip/dibangun.
- Paragraf kedua Our Story terpotong — ditampilkan terpotong, JANGAN dilengkapi (§12).
- Tidak ada cookie banner/privacy di situs ini.
