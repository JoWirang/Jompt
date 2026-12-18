# Laporan Beda — Terra & Clay Lab (gabungan No. 741)

Perbandingan antara situs asli (laporan inspeksi batch 109) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Strip logo brand | Logo bergerak/berubah posisi horizontal; dua keadaan berbeda tertangkap ("VERVE"/"FAHERTY"/"alo"/"Andie"/"BOLL & BRANCH" → "BOLL & BRANCH"/"dermalogica"/"chubbies"/"momofuku"/"SOUNDCLOUD") | Marquee logo berjalan dengan stand-in 20 detik (§11), kedua set logo ditampilkan berurutan | Tidak — §8A r1 Terverifikasi, durasi tidak tercatat; 20 detik adalah stand-in, bukan nilai terukur |
| 2 | Homepage | Headline "Terra & Clay Lab helps consumer brands…" | Kata-kata menggelap dari abu-abu pucat ke hitam saat scroll; hanya satu keadaan tertangkap jelas | Headline dibangun apa adanya, tanpa animasi penggelapan | Tidak — §8A r2 BELUM |
| 3 | Homepage | Foto hero | Foto tampak masih loading di load pertama, sudah termuat di load kedua; tidak ada fade tertangkap dalam dua keadaan | Foto diganti label placeholder [GAMBAR — foto hero], tanpa animasi loading | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "PRICING" / "HIRE TALENT" | Tidak ada perubahan terlihat (2×) | Tanpa perubahan saat hover | Tidak — §8A r4 BELUM |
| 5 | Homepage | Header | Header tetap di atas saat scroll, tanpa gerak | Header sticky, tanpa gerak | Tidak — §8A r5 BELUM |
| 6 | Homepage | Hero | "★★★★★ 4.9 OUT OF 5 (1,700+ REVIEWS)" + "Hire the world's best ecommerce talent" + pill "SHOPIFY DEVELOPER" "AI EXPERT" "DESIGNER" "MARKETER" "ECOM MANAGER" "+" + "Trusted by 30,000+ consumer brands" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Matching agent | "SKIP THE SEARCH" + "01 Intelligent matchmaking" + "Trained on over 70,000 introductions, our matching agent sources from a highly vetted network, delivering the best talent faster than any agency, marketplace or [terpotong]" + panel "How our matching agent finds the right experts:" | Dibangun apa adanya; "marketplace or [terpotong]" tidak dilengkapi (ditulis "marketplace or") | Tidak |
| 8 | Homepage | How it works | "HOW IT WORKS" + "02" + "The fastest path to a perfect hire" + 3 langkah + "HIRE TALENT" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Customer stories | "CUSTOMER STORIES" + "A Fractional eComm Manager for Studio McGee" + "CASE STUDY" + "We didn't have the capacity for a lengthy onboarding process or a lot of day to day direction. Sarah [terpotong]" | Dibangun apa adanya; "Sarah [terpotong]" tidak dilengkapi (ditulis "Sarah") | Tidak |
| 10 | Homepage | Network / footer | "NETWORK" + "4.9 OUT OF 5 (1,700+ REVIEWS)" + "Your next great hire is already in our network." + "Brandon" + "JOIN NETWORK" + "Are you a talented specialist [terpotong]" + "© 2026 Lorem Technologies, Inc." | Dibangun apa adanya; "Are you a talented specialist [terpotong]" tidak dilengkapi | Tidak |
| 11 | /pricing | Halaman kedua | "Free to search. Efficient to scale." + "Get personalized introductions for free, and transparent pricing directly from the talent you hire." + daftar peran + "STANDARD" / "PRO" / "Free" / "Pro [terpotong]" | Dibangun sebagai view kedua di file yang sama (klik "PRICING"); "Pro [terpotong]" tidak dilengkapi (ditulis "Pro") | Tidak |
| 12 | Homepage | Kotak cookie kiri bawah | Kotak kecil "COOKIES" + "Terra & Clay Lab collects cookies to deliver a better experience. By using our website, you agree to our use of cookies." + "ACCEPT" + "X"; menutupi sebagian foto kiri bawah dan sebagian baris copyright | TIDAK dibangun — teksnya hanya di §12 | Tidak — banner cookie tidak pernah dibangun |

## Yang tidak bisa direplika (dan kenapa)

- Strip logo brand (§8A baris 1, Terverifikasi): durasi tidak tercatat — shorthand `logo-marquee-scroll` tanpa durasi di CSS, durasi diatur JS (tidak diukur). Stand-in build 20 detik (preseden 710 r2) hanya stand-in, bukan nilai terukur — §8A tetap "tidak tercatat". Marquee 30 detik di CSS milik teks lain ("Fractional. Flexible"), bukan strip logo — tidak dipakai sebagai fill.
- Headline gelap saat scroll (§8A baris 2, BELUM): hanya satu keadaan — tidak dibangun sebagai animasi.
- Foto hero loading (§8A baris 3, BELUM): tidak ada fade tertangkap dalam dua keadaan — foto dibangun sebagai placeholder, tanpa animasi loading.
- Hover (§8A baris 4, BELUM) dan header sticky (§8A baris 5, BELUM): tanpa gerak yang terverifikasi — dibangun tanpa perubahan hover dan header sticky statis.
- Kotak cookie (§12): tidak dibangun, sesuai aturan — teksnya hanya dicatat di spesifikasi §12.
- Teks [terpotong] ("marketplace or [terpotong]", "Sarah [terpotong]", "Are you a talented specialist [terpotong]", "Pro [terpotong]") — tidak dilengkapi di build maupun di dokumen.
