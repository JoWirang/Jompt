# Laporan Beda — Dispatch Press Craft (gabungan No. 407)

Perbandingan antara situs asli (laporan observasi ulang batch 42 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Pita biru atas | "GET 50% OFF ALL COURSES AND WORKSHOPS!" (berulang); gerakan marquee tidak terverifikasi dari tangkapan (posisi teks tampak sama) | Sama, verbatim, berulang secara statis (tanpa gerakan marquee); §8A #4 tetap "tidak tercatat" | Tidak |
| 2 | Homepage | Header | Logo ikon lingkaran "Hi"; "Catalog", "About", "Cart", "Sign in"; isi dropdown Catalog/About tidak diamati | Sama, verbatim; "Catalog" membuka tampilan Catalog; dropdown tidak dibangun | Tidak |
| 3 | Homepage | Hero headline | "Curate your own creative career" — kata-kata masuk satu per satu (pudar + miring/berputar → penuh, tegak, hitam pekat) | Sama, verbatim; kata-kata masuk dengan durasi terukur 400 ms + delay berjenjang 400/600/800 ms (dari INSPEKSI TERMINAL) | Tidak |
| 4 | Homepage | Sub-headline learner | "Join Dispatch Press Craft with 50,000+ learners worldwide and gain technical skills through our practical courses"; angka menghitung naik (46,395+ → 50,000+; 2,045+ tengah hitungan saat reload) | Sama, verbatim; angka tampil statis "50,000+" (nilai akhir) — durasi count-up tidak terukur, tidak ada animasi hitung yang dikarang; §8A #2 tetap "tidak tercatat" | Tidak |
| 5 | Homepage | Tombol hero | "See our catalog", "Try our free course"; hover 2× tanpa perubahan terlihat | Sama, verbatim; "See our catalog" membuka tampilan Catalog; tanpa perubahan saat hover | Tidak |
| 6 | Homepage | Bentuk warna-warni hero | Segi lima kuning, segitiga hijau, lingkaran merah, bintang merah muda, lingkaran biru muda, segitiga merah; posisi/gerakan tidak terverifikasi berubah | Bentuk-bentuk statis dengan warna yang sama | Tidak |
| 7 | Homepage | Our students work at the best | "Our students work at the best" + logo: "shopify", "Apple", "Google", "Meta", "Microsoft", "Spotify", "The New York Times", "Snapchat" [terpotong] | Sama, verbatim | Tidak |
| 8 | Homepage | Student work | "Student work", "Discover how our students have applied their new skills to real-world projects", "View student work →"; section berisi video (isi video tidak teramati) | Sama, verbatim; video sebagai blok placeholder statis | Tidak — lihat "Yang tidak bisa direplika" |
| 9 | Homepage | Most popular | "Most popular", "See all content →"; 5 kartu kursus verbatim (Plan, Design + Code Your First Website; Visual Design + Branding; Foundation HTML, CSS + Javascript; Digital Project Management; Intro to User Interface Design [terpotong]) + badge FREE/BEGINNER/COURSE/-50% | Sama, verbatim; kartu tampil statis TANPA tombol Previous/Next (tidak terlihat di screenshot) | Tidak |
| 10 | Homepage | Course or workshop? | "Course or workshop?", "Take a course", "or a workshop?", "Learn more →" | Sama, verbatim | Tidak |
| 11 | Homepage | Our learners love us | "Our learners love us", "Hear what our students have to say about their learning experience with Dispatch Press Craft", "Explore all stories →", 3 testimoni verbatim | Sama, verbatim | Tidak |
| 12 | Homepage | Love or hate this effect? | "Love or hate this effect?", "Try Dispatch Press Craft's newest creative coding course and get hands-on with the fun side of code: Experimental Javascript", "Try it out →" | Sama, verbatim | Tidak |
| 13 | Homepage | Get started within seconds | "Get started within seconds", "Create an account in less than 60 seconds and you will be ready to start your creative learning journey. It's that easy.", langkah 1 "Sign up", 2 "Start learning", 3 "Become an expert" + deskripsi, "Try our free course →" | Sama, verbatim | Tidak |
| 14 | Homepage | Footer | TIDAK tertangkap screenshot | TIDAK dibangun | Tidak |
| 15 | Homepage | Cookie bar | Bar biru bawah: "We use essential cookies to make our site work. With your consent, we may also use non-essential cookies to improve your user experience." + "Essential cookies only" / "Sure thing" | TIDAK dibangun (hanya §12) | Tidak — banner tidak pernah direplika |
| 16 | Catalog | Intro katalog | "Your creative learning journey starts here", "Get started within seconds, with 35+ self-paced courses and workshops covering the most in-demand digital skills", "On-demand", "1:1 feedback", "Certification", "Most popular", "Courses + Workshops", "38", "Search...", "DIFFICULTY LEVEL" (Beginner, Intermediate, Advanced), "SUBJECTS" (Design, Code [terpotong]) | Sama, verbatim; tampilan kedua | Tidak |
| 17 | Catalog | Daftar kursus | Kursus yang sama dengan homepage + workshop "Create a pro-level 3D site, using Three.js, Motion One + GLSL shaders" ("FREE", "WORKSHOP"); 8 gambar kartu tercatat gagal dimuat pada tangkapan terakhir | Sama, verbatim; gambar kartu sebagai blok placeholder netral | Tidak |
| 18 | Homepage | Judul laporan pertama | "LEARN TO MAKE THINGS FOR THE INTERNET", "POPULAR COURSES", "WHY LEARN WITH Dispatch Press Craft?", "Dispatch Press Craft is the world's most creative online school" — terverifikasi 0× di homepage HTML | TIDAK dibangun (hanya §12) | Tidak — pengecualian terverifikasi |
| 19 | Homepage | Angka learner alternatif | "Join 10,255+ learners" dari laporan pertama — "10,255" tidak ada di HTML (hanya "50,000") | TIDAK dibangun; build menampilkan "50,000+" | Tidak — pengecualian terverifikasi |

## Yang tidak bisa direplika (dan kenapa)

- Count-up angka learner: angka asli menghitung naik saat load (46,395+ → 50,000+), tetapi durasinya tidak terukur dari observasi maupun CSS — build menampilkan nilai akhir "50,000+" secara statis dan tidak mengarang durasi hitung; §8A #2 tetap "tidak tercatat".
- Video "Student work": isi video tidak teramati, dan tidak ada aset video yang bisa disematkan di file mandiri — build memakai blok placeholder statis.
- Foto/gambar kartu asli tidak bisa dipakai di file mandiri — build memakai blok placeholder netral; semua teks memakai verbatim laporan. (8 gambar kartu katalog tercatat gagal dimuat pada tangkapan terakhir situs asli — build memakai placeholder yang sama netralnya.)
- Marquee pita biru: teks "GET 50% OFF ALL COURSES AND WORKSHOPS!" asli (ada di JS chunk), tetapi gerakannya tidak terverifikasi dari tangkapan dan TIDAK ADA animasi marquee di CSS — build menampilkan teks berulang secara statis; §8A #4 tetap "tidak tercatat".
- Tombol carousel "Previous"/"Next" tidak dibangun: tidak terlihat di screenshot (hanya terlihat di data halaman) — hanya §12.
- Footer homepage tidak dibangun: tidak tertangkap screenshot — hanya §12.
- Banner cookie tidak pernah direplika di build (teks hanya §12).
- Judul hero dan judul section dari laporan pertama tidak dibangun: terverifikasi ABSEN dari homepage HTML — dicatat §12 sebagai "reported but not found in the live homepage — not built".
- Animasi masuk kata headline di build memakai nilai terukur dari INSPEKSI TERMINAL (400 ms, cubic-bezier(0.34,1.56,0.64,1), delay 400/600/800 ms) — satu-satunya pemetaan durasi §8A pada batch ini.
