# Laporan Beda — Primer Lab (gabungan No. 1152)

Perbandingan antara situs asli (laporan inspeksi batch 191) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero (§8A r1) | Foto hero dan heading statis di setiap screenshot dalam satu load | Dibangun statis tanpa animasi load + §11 | Tidak — §8A r1 BELUM, durasi "tidak tercatat" |
| 2 | Homepage | Kartu "Latest News" (§8A r2) | Kartu bergeser ke kiri saat scroll ke bawah dan kembali saat scroll ke atas; gerakan horizontal scroll-driven, bukan perubahan carousel berwaktu | Dibangun sebagai baris kartu statis, tanpa animasi berwaktu + §11 | Tidak — §8A r2 BELUM, durasi "tidak tercatat" |
| 3 | Homepage | Dropdown navigasi (§8A r3) | Panel dropdown muncul instan setelah hover | Panel TIDAK dibangun (isinya tidak tercatat di laporan); hanya tautan navigasi yang dibangun + §11 | Tidak — §8A r3 BELUM; terminal: animasi submenu 0,18 detik (kandidat, terminal-only, tidak masuk §8A) |
| 4 | Homepage | Sticky header (§8A r4) | Bar navigasi atas dan pita iklan tetap terlihat saat scroll | Header dan pita iklan dibangun tetap terlihat saat scroll + §11 | Tidak — §8A r4 BELUM; terminal mengonfirmasi sticky tanpa durasi (bukan animasi berdurasi) |
| 5 | Homepage | Layar abu-abu kosong saat reload (§8A r5) | Layar abu-abu kosong tanpa teks, lalu ter-render normal setelah sekitar 10 detik; loading state | TIDAK dibangun; halaman dibangun dalam keadaan ter-render penuh + §11 | Tidak — §8A r5 BELUM; terminal: shimmer loading 1 detik loop (kandidat, periode shimmer bukan durasi total loading) |
| 6 | Homepage | Iklan atas | "TOMORROW'S DMS, TODAY" / "Your Entire Dealership | One Proven Platform" / "Learn More" | Dibangun verbatim + §11 | Tidak |
| 7 | Homepage | Hero | "ADVOCACY. EDUCATION. EVENTS." / "Primer Lab is the voice of the dealer." / "We fiercely advocate for new-car and -truck dealers, providing unrivaled education and networking opportunities." / "BECOME A MEMBER" | Dibangun verbatim + §11 | Tidak |
| 8 | Homepage | "THE Primer Lab SHOW 2027" | "THE Primer Lab SHOW 2027" / "FEB. 3-6, 2027 • LAS VEGAS" / "REGISTER NOW" | Dibangun verbatim + §11 | Tidak |
| 9 | Homepage | "UPCOMING EVENTS" | "THE Primer Lab SHOW 2027" / "FEB. 3-6, 2027 • LAS VEGAS, NV"; kartu kedua load pertama "Primer Lab CONVENTION — WASHINGTON, D.C."; "Primer Lab WEBINAR SERIES: AI IN THE DEALERSHIP" / "DEC. 10, 2025 • 1 PM ET" | Dibangun sesuai load pertama + §11 | Tidak — varian load berikutnya dicatat di §7.5/§12, tidak dibangun sebagai kartu kedua |
| 10 | Homepage | "PROFESSIONAL DEVELOPMENT" / "RESOURCES FOR DEALERS" | "PROFESSIONAL DEVELOPMENT" / "RESOURCES FOR DEALERS" / "EXPLORE RESOURCES" | Dibangun verbatim + §11 | Tidak |
| 11 | Homepage | "THE VOICE OF THE DEALER" | "Explore our advocacy work" + paragraf advokasi + "EXPLORE ADVOCACY" | Dibangun verbatim + §11 | Tidak |
| 12 | Homepage | "LEADERSHIP DEVELOPMENT" / "Primer Lab RESEARCH" | "Explore the Primer Lab Academy" + paragraf + "EXPLORE THE ACADEMY"; "Explore Primer Lab Research" + paragraf + "EXPLORE RESEARCH" | Dibangun verbatim + §11 | Tidak |
| 13 | Homepage | "LATEST NEWS" | "What High-Performing Dealerships Are Doing Differently With AI"; "$40,000 for St. Jude in Honor of Colleague's Daughter"; "Veteran to Dealer Principal"; "Omar Rodriguez: From Marine Corps Veteran to Dealer Principal"; "Advocacy and Service: A Profile of Rick DeSilva Jr., Liberty Subaru (N.J.)"; "Growing Together: A Profile of John Mitchell Jr."; "Primer Lab Chairman Rob Cochran — October 2026 Letter to Directors and ATAEs" | Dibangun verbatim sebagai kartu statis + §11 | Tidak |
| 14 | Homepage | Footer | Teks footer tidak terbaca; strip cookie merah menutupi bagian bawah halaman di view bawah | Dibangun tanpa teks footer yang tertutup + §11 | Tidak — teks footer tidak dikarang |
| 15 | Halaman kedua | About Primer Lab | "About Primer Lab" / paragraf 100 tahun / paragraf "Founded in 1917..." / "BECOME A MEMBER" di atas foto biru gedung Primer Lab | Dibangun sebagai view kedua dengan teks yang sama + §11 | Tidak |
| 16 | Homepage | Strip cookie merah | Strip merah di sepanjang bawah, tidak ditutup; ikon cookie kecil di kanan bawah | TIDAK dibangun; teksnya hanya di §12 spesifikasi/prompt + §11 | Tidak — cookie tidak pernah dibangun |
| 17 | Homepage | Foto hero / foto kartu / foto gedung | Foto hero biru gelap mobil-mobil, foto kartu berita, foto biru gedung Primer Lab | Dibangun sebagai placeholder kotak berlabel [GAMBAR] + §11 | Tidak — foto asli tidak tersedia sebagai aset |

## Yang tidak bisa direplika (dan kenapa)

- Semua baris §8A (r1–r5, BELUM): durasi "tidak tercatat" — build statis / tanpa animasi berwaktu, sesuai observasi.
- Dropdown (r3): terminal mengukur animasi submenu 0,18 detik (kandidat, terminal-only) — terlalu cepat untuk tertangkap di screenshot, konsisten dengan "muncul instan"; nilai ini TIDAK masuk §8A dan tidak dipakai sebagai animasi terlihat di build.
- Layar abu-abu kosong (r5): loading state sekitar 10 detik — TIDAK dibangun; skeleton shimmer 1 detik loop dari terminal adalah periode shimmer, bukan durasi total loading.
- Kartu event kedua berbeda antar load ("Primer Lab CONVENTION — WASHINGTON, D.C." vs "Primer Lab ACADEMY — DEALER CANDIDATE ACADEMY" / "JAN. 12-16, 2026 • TYSONS, VA") — build memakai load pertama; varian dicatat di §7.5/§12.
- Strip cookie merah: TIDAK dibangun; teksnya hanya di §12.
- Teks footer tidak terbaca (tertutup strip cookie) — footer dibangun tanpa teks yang tertutup itu; tidak ada teks footer yang dikarang.
- Foto asli tidak tersedia sebagai aset — dibangun sebagai placeholder kotak berlabel [GAMBAR].
