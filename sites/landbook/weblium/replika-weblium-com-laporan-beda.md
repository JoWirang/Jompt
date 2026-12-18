# Laporan Beda — Nori Pantry One (gabungan No. 751)

Perbandingan antara situs asli (laporan inspeksi batch 111) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Bar Black Friday | "BLACK FRIDAY: 30% off annual plans + 7 bonuses" + "Time left" + angka countdown "00" "d" "14" "h" "49" "m" (lalu 48, 47) + tombol "Get my bonuses" | Dibangun sebagai bar statis dengan angka "00 d 14 h 49 m" seperti saat pertama tertangkap; countdown tidak berjalan | Tidak — §8A r1 BELUM, "tidak tercatat" |
| 2 | Homepage | Header | Header putih, tetap terlihat di atas saat scroll; hover "Pricing" jadi biru tanpa drop-down; tombol "Start for free" biru tanpa perubahan saat hover | Dibangun sticky di atas; hover "Pricing" jadi biru; tombol "Start for free" tanpa perubahan hover | Tidak |
| 3 | Homepage | Hero | "AI website builder for your business" + paragraf + "Create a website for free" / "View pricing" + 7 poin ("60 days free" … "53% customers came through referrals") + area ilustrasi pucat besar | Dibangun apa adanya; ilustrasi diganti placeholder berlabel "[GAMBAR — ilustrasi pucat area hero Nori Pantry One]" | Tidak |
| 4 | Homepage | Template | "300+ website templates for your industry" + paragraf + 18 pil kategori + kartu template fotografis | Pil kategori dibangun lengkap; kartu template diganti placeholder berlabel "[GAMBAR — template]" (nama template tidak tertangkap di screenshot) | Tidak |
| 5 | Homepage | AI | "AI website builder with drag-and-drop editor" + kartu "AI block" (teks terpotong "anything el") + "Evo AI assistant" + "You know your business. Nori Pantry One handles the rest" + 3 kolom Design / Development / Marketing | Dibangun apa adanya; teks "anything el" dikutip persis seperti di screenshot, tanpa dilengkapi | Tidak |
| 6 | Homepage | Cara kerja + included | "How to make a website from scratch in 3 steps" + 6 video ("Template & styles" … "Tutorials") + "Everything for your website, included" + 7 poin | Dibangun apa adanya (judul video sebagai teks, bukan video) | Tidak |
| 7 | Homepage | Sales tools | "A professional website builder that helps you drive sales" + 6 alat (Forms, Pop-ups, CRM, Notifications, Analytics, Contact export) | Dibangun apa adanya | Tidak |
| 8 | Homepage | Pricing | "How much does it cost to build a website?" + Free / Starter "11" USD/mo / Business "17,5" USD/mo "Most popular" | Dibangun apa adanya (toggle Monthly/Annual statis) | Tidak |
| 9 | Homepage | Footer | "Ready to get started?" + kolom tautan (Website Builder, Company, Legal) | Dibangun apa adanya | Tidak |
| 10 | Homepage | Gambar template loading | Sebagian gambar tampak putih kosong dulu, lalu termuat | Placeholder statis; tidak ada efek loading | Tidak — §8A r3 BELUM, "tidak tercatat" |
| 11 | Pricing | Halaman /pricing | "Nori Pantry One plans and pricing" + "Every annual plan includes a free domain, 30% discount, and 7 bonuses." + "Time left: 0 d 14 h 46 m" + Free "60 days" / Starter "92,4 USD / year" "7,7 USD / month" "11 USD / month" / Business "147 USD / year" "12,25 USD / month" "17,5 USD / month" "MOST POPULAR" "BLACK FRIDAY -30%" | Dibangun sebagai view terpisah di file yang sama | Tidak |
| 12 | Homepage | Support / white-label / FAQ | Dilewati tanpa frame screenshot terbaca; tidak ada teks yang dikutip | Tidak dibangun | Tidak — tidak teramati (§12) |
| 13 | Homepage | Cookie / pop-up | Tidak ada yang terlihat | Tidak ada yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Countdown Black Friday yang berjalan — angka berubah tiap menit di situs asli, tetapi durasi geraknya BELUM ("tidak tercatat"); build memakai angka statis saat pertama tertangkap.
- Gambar template asli — foto template tidak disertakan; diganti placeholder berlabel.
- Section support, white-label, dan FAQ — tidak teramati (tanpa screenshot terbaca); tidak dibangun.
- §8A 0/3, semua BELUM, durasi "tidak tercatat" — tidak ada stand-in durasi pada situs ini.
