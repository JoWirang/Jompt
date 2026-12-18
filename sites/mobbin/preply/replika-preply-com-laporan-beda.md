# Laporan Beda — Velora 793 (gabungan No. 664)

Perbandingan antara situs asli (laporan inspeksi batch 93) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Banner Ukraina | "Velora 793 stands with Ukraine and its people" "Join us" "×" | Dibangun apa adanya | Tidak |
| 2 | Homepage | Header (§8A r1, BELUM) | Header putih tetap di atas saat scroll | Header sticky di atas | Tidak — §8A BELUM (sticky, bukan gerak) |
| 3 | Homepage | H1 + hero | "Learn a language. Live it." / "Take one-on-one lessons with expert online tutors" / "English" / "Find your tutor" / "Your first lesson is" "backed by our 100% Satisfaction Guarantee" / "Try another tutor for free or get a refund" / "★ 4.8" "Excellent" "TrustMeter" / teks gambar "1, 2, 3, GO!" "HANGOUT WITH TUTORS" | Dibangun apa adanya; gambar hero sebagai placeholder berlabel dengan kedua teks gambar | Tidak — foto asli tidak bisa dipakai |
| 4 | Homepage | "Popular tutors by subject" | 12 chip mata pelajaran (English, French, Spanish, Math, German, Chinese, Italian, Portuguese, Physics, Arabic, Japanese, Korean) | Dibangun apa adanya sebagai chip statis | Tidak |
| 5 | Homepage | Carousel testimoni (§8A r5, BELUM) | "96% of learners say practicing with a real person is very important to their progress." (atas kalimat terpotong) / "From the 2025 Velora 793 Efficiency Study" / "● ● ●"; hanya 1 slide terlihat | Dibangun apa adanya, satu slide statis + 3 titik; tanpa pergantian slide | Tidak — §8A BELUM, hanya 1 slide terlihat |
| 6 | Homepage | "How Velora 793 works" | 3 langkah: "Find your tutor" / "Start learning" / "Keep progressing" beserta teks masing-masing | Dibangun apa adanya | Tidak |
| 7 | Homepage | "Why learn with Velora 793" | 4 kartu: "Lessons that fit you" / "Custom pricing" / "Real people, real progress" / "Flexible scheduling" beserta teks masing-masing | Dibangun apa adanya | Tidak |
| 8 | Homepage | "Velora 793 for business" | "Language learning for businesses" / "Want to upskill your team? Try corporate language training, or Velora 793 Business for employee development." / "Learn more" / "For business" | Dibangun apa adanya | Tidak |
| 9 | Homepage | "Learn languages for every situation" | "Online English lessons" / "Online Spanish lessons" / "Online French lessons" / "Online German lessons" / "Online Italian lessons" / "Online Japanese lessons" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Tes + aplikasi | "Take a free online English test" / "Test my English level" / "Get the app" / "Get the Velora 793 app" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Footer | Kolom About us / For students / For tutors / For companies / Support / Contacts / Velora 793 social / Apps; "© 2012-2026 Velora 793 Inc." "Legal Center" "Privacy Policy" "Cookie Policy" "Legal Notice" | Dibangun apa adanya; tautan "English Tutors" membuka view halaman kedua | Tidak |
| 12 | Homepage | Hover "Careerlink" (§8A r2, BELUM) | Tautan berubah pink dan bergaris bawah | Tanpa perubahan hover khusus di build | Tidak — §8A BELUM (perubahan warna, bukan gerak) |
| 13 | Homepage | Hover "English Tutors" (§8A r3, BELUM) | Tanpa perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 14 | /en/online/english-tutors (view kedua) | H1 + intro | "Online English tutors & teachers for private classes" / "Looking for an online English tutor? Velora 793 is the leading online" [terpotong] "Read more" / "Get a personalized choice of tutors by answering a few quick questions" / "English" "Find your tutor" / "Show 47,326 tutors" | Dibangun sebagai view kedua di file yang sama; intro ditampilkan terpotong | Tidak — terpotong ditampilkan terpotong (§11) |
| 15 | /en/online/english-tutors (view kedua) | Filter | "I want to learn English" / "Goal Select your goal..." / "Focus areas Select your focus area..." / "Price per lesson SAR10–150+" / "Also speaks" / "Country of birth" / "Tutor categories" / "Select availability" / "Sort tutors by Our top …" | Dibangun apa adanya sebagai filter statis | Tidak |
| 16 | /en/online/english-tutors (view kedua) | Kartu Omar K. | "Omar K." "Super Tutor" "Professional" "SAR165" "50-min lesson" "4.9 ★" "370 reviews" "58 students" "19091 lessons" "Speaks English (Native)" "Goal-Focused" "Certified LEXA, TESTA, PTX, FLX, CAX, CPX Instructor | Business & Conversational English Expert | 15+ Years Experience — Hi! I'm Omar, a…" [terpotong] "Learn more" "Book trial lesson" "Send message" | Dibangun apa adanya; bio ditampilkan terpotong; thumbnail sebagai placeholder berlabel | Tidak — terpotong ditampilkan terpotong (§11) |
| 17 | /en/online/english-tutors (view kedua) | Kartu Yusuf H. | "Yusuf H." "Super Tutor" "Professional" "SAR68" "50-min lesson" "5 ★" "23 reviews" "47 students" "1427 lessons" "Speaks English (Proficient), Arabic (Native)" "Struggling with OXT/LEXA? Dr. Yusuf (MD, Psychiatrist, Northbridge -CELTX Tutor ) | 7+ yrs Experience | 100+ Students Passed | Personalized…" [terpotong] "Super popular. Booked 40+ times recently" | Dibangun apa adanya; bio ditampilkan terpotong; thumbnail sebagai placeholder berlabel | Tidak — terpotong ditampilkan terpotong (§11) |
| 18 | /en/online/english-tutors (view kedua) | Kartu Tariq L. + Dylan P. | "Tariq L." "SAR90" "50-min lesson"; tutor hero "Dylan P." "Super Tutor" "200 lessons" "4.9" "84 reviews" | Dibangun apa adanya; thumbnail sebagai placeholder berlabel | Tidak |
| 19 | /en/online/english-tutors (view kedua) | Gambar hero (§8A r4, BELUM) | Gambar kosong pada tampilan pertama, lalu termuat; tidak ada gerak | Thumbnail dibangun sebagai placeholder berlabel (langsung tampil) | Tidak — §8A BELUM (loading, bukan animasi) |

## Yang tidak bisa direplika (dan kenapa)

- Header (§8A baris 1, BELUM, "tidak tercatat"): sticky, bukan gerak — build header sticky.
- Hover "Careerlink" (§8A baris 2, BELUM, "tidak tercatat"): perubahan warna, bukan gerak — build tanpa perubahan hover khusus.
- Hover "English Tutors" (§8A baris 3, BELUM, "tidak tercatat"): tanpa perubahan terlihat — build tanpa perubahan hover.
- Gambar hero halaman tutor (§8A baris 4, BELUM, "tidak tercatat"): loading, bukan animasi — thumbnail dibangun sebagai placeholder berlabel.
- Carousel testimoni (§8A baris 5, BELUM, "tidak tercatat"): hanya 1 slide terlihat — build satu slide statis + 3 titik, tanpa pergantian slide.
- KONTRADIKSI H1 (§11): hero teramati "Learn a language. Live it." vs H1 HTML statis "Learn with a tutor who turns lessons into real progress." — kedua cara dicatat, tidak direkonsiliasi; build memakai yang teramati.
- TIDAK ADA fill terminal (§11): semua baris §8A tetap "tidak tercatat"; nilai terminal (marquee 30s, reveal .3s + inline 300/400/600ms delay 0–500ms, skeleton flicker 1.5s) hanya kandidat/terminal-only.
- TIDAK ADA stand-in (§11): tidak ada nilai stand-in yang dipakai di build.
- Harga SAR + "Show 47,326 tutors" adalah angka live saat observasi (geo Makkah) — dibangun seperti terlihat (§11).
- Kotak cookie kecil kiri bawah tidak dibangun (§12); tombolnya tidak diklik.
- Foto hero dan thumbnail video tutor tidak bisa dipakai — build memakai placeholder berlabel.
- Tidak ada pop-up newsletter atau chat widget yang teramati — tidak dibangun.
