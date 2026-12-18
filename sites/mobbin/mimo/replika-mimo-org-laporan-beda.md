# Laporan Beda — SyncHarbor West (gabungan No. 663)

Perbandingan antara situs asli (laporan inspeksi batch 93) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | /pro | Countdown pricing | "03:08:47:02" berdetak ke "03:08:46:59"; interval 1 detik terukur dari dua screenshot | JS nyata: mulai dari 03:08:47:02, berdetak tiap 1 detik, format DD:HH:MM:SS | Tidak — §8A r1 Terverifikasi, durasi "1 detik" terisi dari terminal (`setInterval(…,1e3)`) |
| 2 | /pro | Harga muncul setelah spinner | Spinner bundar dulu, lalu harga €9.99 / €10 muncul | Harga ditampilkan langsung (€9.99 / €10), tanpa spinner | Tidak — §8A r2 BELUM (loading, bukan animasi); spinner tidak dibangun |
| 3 | Homepage | Header sticky | Header gelap tetap di atas saat scroll | Header dibangun sticky | Tidak — §8A BELUM |
| 4 | Homepage | Hero "Learn Python\|" | Kursor berkedip terlihat setelah "Python"; kata tidak berubah selama observasi, rotasi kata tidak terverifikasi | Kursor berkedip dibangun setelah "Python", TANPA rotasi kata | Tidak — §8A r4 BELUM; kursor `.9s step-end infinite` dari CSS tidak dipakai sebagai fill karena baris ini soal rotasi kata (terminal-only) |
| 5 | Homepage | Hover "Start learning for free" (CTA penutup) | Tanpa perubahan warna terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 6 | Homepage | Hover tautan footer "About" | Tanpa underline atau perubahan warna tertangkap | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 7 | Homepage | Klik tautan footer "Pricing" | Navigasi terjadi setelah jeda singkat; tidak ada gerak terlihat | Klik membuka view kedua (/pro) | Tidak — §8A BELUM |
| 8 | Homepage | Header + hero | "SyncHarbor West" / "Courses ∨" / "Resources ∨" / "Pricing" / "EN ∨" / "Log in" / "Sign up for free"; H1 "Learn Python\| for the age of AI"; "Learn to code in Python, JavaScript, HTML, CSS, & more"; "Join 40+ million learners and start coding"; "Start learning for free"; "No credit card required" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Sampul buku | "PYTHON" "HTML" "JAVASCRIPT" "SQL" "TYPESCRIPT" "C++" "SWIFT" "KOTLIN" "JAVA" "REACT" "R" "CYBERSECURITY" | Dibangun apa adanya | Tidak |
| 10 | Homepage | "Trusted by teams at" | "Glimmer" "Glimmer" "Rivermart" "Microcore" "Mirrorline" "Voltgrid" "Orchardly" "Bluefold" — "Glimmer" dua kali | Dibangun apa adanya, "Glimmer" dua kali | Tidak |
| 11 | Homepage | "HOW IT WORKS" | LEARN / PRACTICE / BUILD dengan teks masing-masing | Dibangun apa adanya | Tidak |
| 12 | Homepage | Kartu demo | "How to build a website"; "Photography competition winner"; teks HTML + kode "src" "alt"; "A picture of a photography competition winner."; "Continue ⌘↵" | Dibangun apa adanya | Tidak |
| 13 | Homepage | Label + kursus | "INTERACTIVE" "PERSONALIZED" "CAREER-ORIENTED"; 6 kartu "Career Path" (Python 30h, Full-Stack 20h, Front-End 15h, JavaScript 12h, SQL 15h, HTML 4h) | Dibangun apa adanya | Tidak |
| 14 | Homepage | AI + kuis | "Learn to code with AI"; "Learn to code with an AI tutor"; kuis "What does \"AI\" stand for?" dengan opsi A–D; "Continue" | Dibangun apa adanya | Tidak |
| 15 | Homepage | Testimoni | "WHAT OUR LEARNERS SAY"; "Why learners love SyncHarbor West"; "40+ million people learning to code"; "4.9/5" App Shelf, "4.9/5" Play Market, "4.7/5" TrustMeter; 3 kutipan | Dibangun apa adanya | Tidak |
| 16 | Homepage | Aplikasi mobile + FAQ + penutup | "MOBILE APP"; "Learn to code on the go"; "Scan to install"; "App Shelf" "Play Market"; 6 pertanyaan FAQ; "Learn to code the modern way"; "Start learning for free" | Dibangun apa adanya | Tidak |
| 17 | Homepage | Footer | Kolom "Company" "About" "Careers" — "Resources" "Blog" "Glossary" — "Courses" "All courses" "Full-Stack Development" — "Product" "Login" "Register"; tautan bawah tidak sepenuhnya terbaca | Dibangun apa adanya; tautan bawah yang tidak terbaca tidak dilengkapi | Tidak — §12 |
| 18 | /pro | Banner promo + kartu harga | "🔥Black Friday: 60% off Max"; "Kickstart your coding journey"; "Save more than 33%"; "Monthly" "Yearly"; Basic "Free" "Forever"; pro "€9.99" "/month billed yearly"; max "€10" "€24.99" "/month billed yearly" "60% OFF" | Dibangun apa adanya; "€24.99" dicoret | Tidak |
| 19 | /pro | "See all features" + "Featured in" + perbandingan + testimoni + FAQ | "TechDaily" "The Metro Ledger" "WIRELINE" "GADGETRY" "The Capital Post"; "Feature comparison"; kutipan Mira K. "Front-End Developer"; 3 pertanyaan FAQ | Dibangun apa adanya | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- §8A 1/7 Terverifikasi — hanya r1 (countdown) yang terverifikasi, dengan durasi "1 detik" yang TERPETAKAN dari terminal (`setInterval(…,1e3)` di chunk `0-luyxlhfa4e2.js`, komponen `campaignCountdown`, format `${DD}:${HH}:${MM}:${SS}`). Semua baris lain BELUM, durasi "tidak tercatat".
- Kursor `.9s step-end infinite homepage-typewriter-cursor-blink` memang ada di CSS, tapi baris r4 soal rotasi kata — nilai itu terminal-only, JANGAN dipakai sebagai fill; build memakai kursor berkedip tanpa rotasi kata.
- Spinner nprogress `.4s linear infinite` dan scroll `360s linear infinite` terminal-only, tidak dipakai di build.
- Tidak ada stand-in durasi/interval lain untuk situs ini.
- Tautan footer bawah tidak sepenuhnya terbaca di screenshot — tidak dilengkapi.
- Sampul buku, gambar demo, dan gambar asli tidak bisa dipakai — build memakai placeholder berlabel.
