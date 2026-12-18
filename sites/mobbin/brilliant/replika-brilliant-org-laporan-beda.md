# Laporan Beda — SyncHarbor Digital (gabungan No. 660)

Perbandingan antara situs asli (laporan inspeksi batch 92) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header pill | "SyncHarbor Digital" / "Sign in" / "Get started" — pill hitam mengambang | Dibangun apa adanya; pill tetap di atas saat scroll | Tidak |
| 2 | Homepage | Hero | "The best way to learn math and coding" / "Visual, interactive lessons that make math and coding feel effortless." / "I'm a learner" / "I'm a parent or teacher" | Dibangun apa adanya | Tidak |
| 3 | Homepage | Kartu topik hero | "Graphing" / "Machine Learning" / "Data Science" / "Probability" / "Geometry" / "Algebra" / "Calculus" / "Statistics" / "Logic" / "Computer Science" / "Physics" / "Chemistry" | Dibangun apa adanya sebagai kartu miring berwarna | Tidak |
| 4 | Homepage | Meet Koji | "Meet Koji, your personal AI tutor" / "Math" / "Coding" / "Visual, interactive tutoring" + penjelasan + "Help on demand" / "Comprehensive skill mastery" / "Adaptive learning plan" / "Progress tracking" + soal "(x + 4)(x + 2) = ?" / "= x² + □ + □ + □" / "2x" / "4x" / "8x" / "2" / "4" / "8" | Dibangun apa adanya; soal interaktif sebagai teks + "Video placeholder — visual matematika interaktif (x + 4)(x + 2)" | Tidak |
| 5 | Homepage | From grade 5 to college and beyond | Judul + 2 paragraf + "Math" / "Coding" / "Level" / "Foundations" / "Algebra" / "Calculus" / "Probability and Statistics" / "Mind-Bending Math" + "Algebra: Covered topics" + 21 topik + soal "y = (x + 1)² − 4" / "Graph the equation." / "Complete the expression." / "z²" / "z" / "2" / "1" | Dibangun apa adanya; grafik parabola sebagai "Video placeholder — grafik parabola y = (x + 1)² − 4" | Tidak |
| 6 | Homepage | A plan that adapts to you | "A plan that adapts to you" / "Daily lessons personalized to your goals, your pace, and your progress." / "Daily lessons" / "Personalized practice" / "Adaptive learning" / "Assessments" / "Reviews" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Track your progress | "Track your progress" / "See your accuracy, streak, and skill growth over time." / "Overall accuracy" / "94.5%" / "▲2.3%" / "From last week" / "Problems solved" / "Th" / "F" / "S" / "Su" / "M" / "T" / "W" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Testimoni | "I love how SyncHarbor Digital makes math feel like a game…" / "Noah" / "Student" ; "SyncHarbor Digital has transformed the way I teach…" / "Sarah" / "Teacher" ; "I finally understand calculus…" / "Alex" / "College student" — kartu samping memudar, tengah penuh | Dibangun apa adanya; kartu samping dengan opasitas lebih rendah, kartu tengah penuh | Tidak |
| 9 | Homepage | CTA akhir + footer | "Start learning for free" ; "Ready to start learning?" / "Join millions of learners around the world." / "Get started for free" ; footer lengkap + "© 2026 SyncHarbor Digital Worldwide, Inc., SyncHarbor Digital and the SyncHarbor Digital Logo are trademarks of SyncHarbor Digital Worldwide, Inc." | Dibangun apa adanya | Tidak |
| 10 | Homepage | Hover "I'm a learner" / "I'm a parent or teacher" | Tidak ada perubahan terlihat / tidak terkonfirmasi | Tanpa perubahan saat hover | Tidak — §8A r2/r3 BELUM |
| 11 | Homepage | Header pill sticky | Tetap di atas saat scroll | Pill tetap (position sticky) | Tidak — §8A r1 BELUM (sticky bukan gerak) |
| 12 | Homepage | Section muncul / visual interaktif | Muncul saat scroll, teks awalnya samar; visual interaktif ditampilkan; tidak ada gerak berwaktu terukur/terkonfirmasi | Scroll normal tanpa efek; visual sebagai placeholder video | Tidak — §8A r4/r6 BELUM |
| 13 | Pricing (hal. 2) | Judul + banner | "Unlock the full SyncHarbor Digital experience" / "Premium gives you access to unlimited learning and tutoring – and more." / "SAVE 30% FOR BLACK FRIDAY · ANNUAL PLANS" | Dibangun apa adanya di view kedua | Tidak |
| 14 | Pricing (hal. 2) | Paket + harga SAR | "Billing interval" / "Monthly" / "Annual MOST POPULAR" (terpilih) / "Plan" / "Individual SAR56.25 SAR39.38 /month *" (terpilih) / "Family SAR115 SAR80.50 /month * 6 seats included" / "Subscribe now" | Dibangun apa adanya; harga SAR karena observasi dari Arab Saudi (§11) | Tidak |
| 15 | Pricing (hal. 2) | Footnote | "*Billed as one payment. Renews annually, cancel anytime. You can turn off auto-renew from your setti[terpotong]" | Ditampilkan terpotong ("…from your setti…") | Tidak |
| 16 | Pricing (hal. 2) | Kutipan pers + Benefits + hadiah/grup | ""Tantalizing"" / "The New York Times" / "Over 100,000 5-star reviews" / "App of the Day" / "Best App" / ""Advanced"" / "The Atlantic" ; "Level up with Premium" ; tabel "Benefits" / "Daily lesson" / "Unlimited learning" / "Tutoring by Koji" / "No ads" / "Jump ahead and personalized practice" / "Free" / "Premium" ; "Supercharge your learning" ; "Share the gift of Premium" / "Gift plan" / "Gift Premium" / "Group plan" / "Learn more" | Dibangun apa adanya di view kedua | Tidak |
| 17 | Homepage | Cookie / pop-up / chat | TIDAK ada | Tidak dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video matematika interaktif (§12): tidak ada aset video — dibangun sebagai placeholder "Video placeholder — …" sesuai konvensi.
- Segel "kidSAFE COPPA Certified seal" (§12): dibangun sebagai teks saja, bukan gambar segel.
- Footnote terpotong (§11): "You can turn off auto-renew from your setti[terpotong]" — ditampilkan terpotong, tidak dilengkapi.
- Harga SAR (§11): mata uang yang tampil SAR karena observasi dari Arab Saudi — dibangun apa adanya.
- Kartu testimoni samping memudar (§11): dibangun dengan opasitas lebih rendah, kartu tengah penuh — hanya state, bukan gerak carousel (§8A r5 BELUM).
- Hover (§8A r2/r3, BELUM, "tidak tercatat"): tanpa perubahan terlihat — build tanpa perubahan hover.
- Header pill sticky (§8A r1, BELUM, "tidak tercatat"): sticky/fixed bukan gerak — build memakai sticky tanpa animasi.
- Section muncul (§8A r4, BELUM, "tidak tercatat"): tidak ada fade/slide berwaktu terukur — build tanpa efek reveal; nilai reveal H1 terminal (700ms ease-out + 1000ms cubic-bezier(0.22,1,0.36,1), delay 80ms) tetap terminal-only, JANGAN jadi fill.
- Carousel testimoni (§8A r5, BELUM, "tidak tercatat"): hanya state, tidak ada gerak slide — build menampilkan ketiga kartu statis.
- Visual interaktif (§8A r6, BELUM, "tidak tercatat"): gerak tidak terkonfirmasi — build memakai placeholder video statis.
- TIDAK ada fill §8A dari inspeksi terminal di situs ini — semua Durasi "tidak tercatat".
- Tidak ada cookie banner, pop-up, atau chat widget di situs ini — tidak ada yang dibangun untuk itu.
