# Laporan Beda — BriefcaseOps West (gabungan No. 661)

Perbandingan antara situs asli (laporan inspeksi batch 93) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero fade-in saat load | Fade-in dari sangat pucat ke penuh, terverifikasi; durasi tidak terukur | Fade-in 1,2 detik (stand-in, preseden 591) | Tidak — stand-in dinyatakan di §11 spec + prompt + laporan ini; §8A tetap "tidak tercatat" |
| 2 | Homepage | Marquee kartu review, dua baris | Kartu bergerak horizontal; posisi berbeda antar screenshot; kecepatan tidak terukur | Marquee 20 detik per putaran (stand-in, preseden 592) | Tidak — stand-in dinyatakan di §11 spec + prompt + laporan ini; §8A tetap "tidak tercatat" |
| 3 | Homepage | Header sticky | Header (pill putih) tetap di atas saat scroll | Header dibangun sticky | Tidak — §8A BELUM |
| 4 | Homepage | Hover tautan footer "Blog" | Tampak lebih terang/tebal; perubahan warna, bukan gerak | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 5 | Homepage | Hover tautan footer "BriefcaseOps West For Business" | Tanpa perubahan tertangkap | Tanpa perubahan saat hover; klik membuka view kedua (/b2b) | Tidak — §8A BELUM |
| 6 | Homepage | Section metode / Practice / Apply muncul | Muncul saat masuk viewport; tidak ada gerak terlihat | Section tampil langsung, tanpa animasi reveal | Tidak — §8A BELUM |
| 7 | Homepage | Strip cookie | Ada di load pertama, tidak terlihat setelah reload | Tidak dibangun (§12 saja) | Tidak — banner cookie tidak pernah dibangun |
| 8 | Homepage | Header + hero | "BriefcaseOps West" / "Explore ∨" / "English ∨" / "Get Started →"; H1 "Good things happen when we BriefcaseOps West"; subteks; "Start Speaking for free"; "Get started on mobile or desktop"; "Free 7-day trial • No commitment" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Penghargaan | "Featured by vendor" "App of the Day" — "Best Language App" "Gadget Review Weekly" — "Awarded play store" "#1 App Self-Development" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Pengantar bahasa | "Don't just learn languages, start speaking them"; "Available in Korean \| Japanese \| French \| Spanish \| Italian \| English \| Chinese" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Metode LEARN / PRACTICE / APPLY | Tiga langkah + kartu "At a Restaurant", "Your turn", dialog BriefcaseOps West Tutor, "Roleplays", "Learn on the go", "Live conversations" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Kutipan + grafik | "BriefcaseOps West gave me a confidence boost unlike anything I've used before." — "Elena, 2-year BriefcaseOps West learner"; grafik SUN 110 – SAT 1,110; "PHRASES"; "Jessica Park" | Dibangun apa adanya | Tidak |
| 13 | Homepage | "Built by Experts" | Kutipan Dana Whitlock "CEO of Northlight AI"; "Theo Brandt" "Investor at" [terpotong] | Dibangun apa adanya; "Investor at" tampil terpotong | Tidak |
| 14 | Homepage | Statistik | "Millions Love Learning with BriefcaseOps West"; "4.8" "Based on 100K+ ratings"; "10M" "Downloads, globally"; "100K+" "ratings" | Dibangun apa adanya | Tidak |
| 15 | Homepage | Kartu review | 6 teks review terpotong di tepi kartu | Dibangun terpotong persis seperti teramati | Tidak — tampilkan terpotong (§11) |
| 16 | Homepage | FAQ | 6 pertanyaan + 2 jawaban yang terlihat, satu terpotong | Dibangun apa adanya; jawaban yang terpotong tampil terpotong | Tidak |
| 17 | Homepage | CTA akhir + footer | "Start Speaking for Free"; "Get Started →"; footer multi-kolom; "© 2026 BRIEFCASEOPS WEST LABS, INC. ALL RIGHTS RESERVED" | Dibangun apa adanya | Tidak |
| 18 | /b2b | Halaman BriefcaseOps West for Business | "Elevate your Team's English with BriefcaseOps West for Business"; "Offer your organization the world's most advanced AI language tutor"; "200+ Brands Rely on BriefcaseOps West for Business"; statistik 90% / 77% / 60%; "Always-On"; "Cost-Effective & Ever-Improving"; "Enterprise Support & Self-Serve L&D Portal"; "BriefcaseOps West is one of Silicon Valley's Fastest Growing AI Startups"; footer "© 2025 BRIEFCASEOPS WEST LABS, INC. ALL RIGHTS RESERVED" | Dibangun sebagai view kedua; footer "© 2025" di view /b2b, "© 2026" di homepage | Tidak — kontradiksi tahun dicatat kedua cara (§11) |
| 19 | /b2b | Baris "60%" | "Users [English Confidence — cut off by the cookie strip, truncated]" terpotong oleh strip cookie | Dibangun terpotong persis seperti teramati | Tidak — tampilkan terpotong (§12) |

## Yang tidak bisa direplika (dan kenapa)

- §8A 2/7 Terverifikasi — r1 dan r2 terverifikasi geraknya, tapi durasinya "tidak tercatat": inspeksi terminal membuktikan hero fade-in dan marquee review digerakkan JS Webflow, bukan CSS (satu-satunya keyframes di CSS BriefcaseOps West adalah `spin`); tidak ada nilai terminal untuk keduanya. Build memakai stand-in yang DINYATAKAN: fade-in hero 1,2 detik (preseden 591) dan marquee 20 detik per putaran (preseden 592) — §8A tetap "tidak tercatat".
- Strip cookie tidak dibangun — teksnya hanya di §12.
- Teks review terpotong di tepi kartu dan baris "60%" /b2b yang tertutup strip cookie ditampilkan terpotong, tidak dilengkapi.
- Kontradiksi footer "© 2026" (homepage) vs "© 2025" (/b2b) dicatat kedua cara, tidak direkonsiliasi.
- Mockup ponsel hero dan foto/gambar asli tidak bisa dipakai — build memakai placeholder berlabel.
