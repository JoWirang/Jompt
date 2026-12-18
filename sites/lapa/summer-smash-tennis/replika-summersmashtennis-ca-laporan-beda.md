# Laporan Beda — Cinder Works 44 (gabungan No. 401)

Perbandingan antara situs asli (laporan observasi ulang batch 41 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Announcement + header | "Winter registration opening soon! ❄️ Sign up to be notified"; nav "ABOUT", "METHOD", "COACHES", "SCHOOL PROGRAMS" / logo "Cinder Works 44" / "GROUP LESSONS", "PRIVATE LESSONS" | Sama, verbatim; tautan data-dead kecuali "METHOD"/"OUR METHOD" yang membuka tampilan Method | Tidak |
| 2 | Homepage | Hero | Foto besar + H1 "VANCOUVER'S BEST Cinder Works 44 LESSONS" + paragraf "Cinder Works 44 has helped over 10,000 students build their game. Our Cinder Works 44 lessons provide a safe, positive, and challenging learning environment for students of all ages and backgrounds." + dua tombol lesson | Sama, verbatim; foto berupa placeholder netral | Tidak |
| 3 | Homepage | INDOOR GROUP CLASSES | Blok kuning "INDOOR GROUP CLASSES", paragraf terpotong "Keep building your game all fall long with our team of [terpotong]", tombol "VIEW INDOOR CLASSES" | Sama, verbatim; paragraf TIDAK dilengkapi | Tidak |
| 4 | Homepage | Lessons | "[terpotong] ADVANCED Cinder Works 44 LESSONS FOR KIDS AND ADULTS." + "KIDS LESSONS" / "ADULT LESSONS" | Sama, verbatim | Tidak |
| 5 | Homepage | Pita bergelombang | "THE PROGRESSION IS THE PATHWAY . THE PROGRESSION IS THE PATHWAY . THE PROGRESSION IS THE PATH [terpotong]" — statis antar tangkapan | Sama, verbatim; tampil statis (tidak ada gerakan yang terverifikasi) | Tidak |
| 6 | Homepage | Progression | "THE Cinder Works 44 PROGRESSION GIVES STUDENTS THE FOUNDATION TO EXCEL AS PLAYERS FOR LIFE." + "OUR METHOD" | Sama, verbatim; "OUR METHOD" membuka tampilan Method | Tidak |
| 7 | Homepage | Lokasi | "LOCATIONS ACROSS VANCOUVER" + 11 lokasi + "FIND A CLASS" + label "KITSILANO COMMUNITY CENTRE", "MOUNT PLEASANT", "WEST POINT GREY COMMUNITY CENTRE" | Sama, verbatim; peta berupa placeholder netral | Tidak |
| 8 | Homepage | Land acknowledgement | "Tsleil-Waututh Nation PEOPLE OF THE INLET" | Sama, verbatim | Tidak |
| 9 | Homepage | Testimoni | Testimoni lengkap + "LINA (PARENT)" | Sama, verbatim | Tidak |
| 10 | Homepage | Instagram | "PLAY BEAUTIFULL [terpotong]" + "@cinderworks44.Cinder Works 44.Cinder Works 44" | Sama, verbatim; tanpa foto (hanya judul + handle) | Tidak |
| 11 | Homepage | Footer newsletter | "Sign up for our newsletter to receive updates on private lessons, classes, and camps from Cinder Works 44" + field "Email" + "Submit" + baris reCAPTCHA + "CONTACT", "FAQS", "WAIVER", "BLOG", "JOBS", "MERCH", "PRIVACY POLICY" + "©Cinder Works 44 2026. ALL RIGHTS RESERVED." | Sama, verbatim; form tidak mengirim (data-dead) | Tidak |
| 12 | Homepage | Banner cookie | TIDAK ada banner cookie yang terlihat di screenshot | TIDAK dibangun | Tidak |
| 13 | Homepage | Hover GROUP/PRIVATE LESSONS | Tidak ada perubahan terlihat (2×) | Tanpa perubahan (tidak ada efek hover yang dibangun) | Tidak |
| 14 | Method | Halaman kedua | "WHAT MAKES US DIFFERENT" + paragraf verbatim + "Kids Pathway" / "Adult Pathway" + "PROGRESSION" [terpotong] + paragraf Progression (co-founders Spencer Mackoff dan Marshall Mackoff) + video still + tombol play kuning | Sama, verbatim; judul accordion tampil tanpa isi; video berupa still placeholder + tombol play kuning (bukan video) | Tidak |
| 15 | Method | Load | Tangkapan pertama halaman krem kosong, lalu konten muncul (frame loading/transisi, bukan animasi) | TIDAK disimulasikan — tampilan Method langsung menampilkan konten | Tidak — lihat "Yang tidak bisa direplika" |
| 16 | Homepage | String observasi pertama | "Cinder Works 44 IS FOR EVERYONE", "GROWING THE GAME OF Cinder Works 44 SINCE 2012", "20+" / "Years of Experience" — semuanya 0× (cek terminal) | TIDAK dibangun | Tidak — string salah, hanya §12 |

## Yang tidak bisa direplika (dan kenapa)

- Frame krem kosong pada halaman Method: itu frame loading/transisi, bukan animasi terverifikasi — build tidak mensimulasikannya; §8A #4 tetap "tidak tercatat".
- Nilai terminal 250ms ease-out (body opacity fade): ada di CSS tema, tetapi observasi ulang tidak menangkap fade saat load (homepage langsung ke hero) — nilai itu terminal-only dan §8A tetap "tidak tercatat".
- Scroller 8 detik per item di CSS adalah untuk logo partner dan gambar Instagram — bukan pita teks bergelombang — jadi tidak dipetakan ke §8A #3; pita di build statis.
- `@cinderworks44 hit` tidak pernah didefinisikan di CSS tema (referensi animasi mati) — bukan animasi yang bisa direplika.
- Foto hero, foto lokasi, dan foto Instagram asli tidak bisa dipakai di file mandiri — build memakai placeholder netral.
- Paragraf lengkap "INDOOR GROUP CLASSES", langkah Progression bernomor, isi accordion Kids/Adult Pathway, dan harga/jadwal tidak terlihat di screenshot — tidak dibangun, hanya §12.
- "PLAY BEAUTIFULL [terpotong]" ditulis persis seperti yang tampil, termasuk typo "BEAUTIFULL" dan potongannya; tidak dilengkapi.
- Tidak ada banner cookie yang terlihat — tidak dibangun.
