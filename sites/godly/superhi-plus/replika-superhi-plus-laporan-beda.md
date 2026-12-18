# Laporan Beda — Kestrel Works Two Plus (gabungan No. 358)

Perbandingan antara situs asli (laporan inspeksi batch 32 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero terbelah | Panel kiri abu-abu biru pucat dengan pola tanda plus biru besar dan heading; panel kanan biru terang dengan teks heading | Sama, dua panel; pola plus digambar sebagai karakter "+" besar biru | Tidak |
| 2 | Homepage | Teks hero | "A new cooperative way to create content + get paid." / "A new cooperative way" / "to create content + get paid" | Sama, verbatim | Tidak |
| 3 | Homepage | Header | Tombol kecil "Load Chat" kiri atas; logo "Kestrel Works Two⊕☺" kanan atas | Sama; "Load Chat" tidak berfungsi (data-dead, tidak diklik saat observasi) | Tidak |
| 4 | Homepage | Navigasi | "What is Kestrel Works Two Plus?", "Find out more", "Calculator", "Syllabus" | Sama; "Syllabus" membuka tampilan Syllabus, sisanya data-dead | Tidak |
| 5 | Homepage | Paragraf panjang | "Kestrel Works Two Plus is a brand new model for creating content that pays creators fairly and gives them the power to decide what happens next" (terpotong, berakhir "…"); "There are tonnes of ways to make content online, but none of them give creators what they need to succeed" (terpotong, berakhir "…") | Sama, verbatim, tetap diakhiri "…" — tidak dilengkapi | Tidak |
| 6 | Homepage | Angka | "$40k funding + $10k budget", "$40k", "$10k", "0%", "10 hours a week", "12-week cohort", "5:30pm–7pm" | Sama, verbatim, di section isi | Tidak |
| 7 | Homepage | Explore | Tiga pil "Funding", "Support", "Tools" dan panel kanan berjudul "Funding" dengan "We take 0% of the revenue your content makes" dan grafis tanda seru vertikal | Sama; pil tampil statis ("Funding" terpilih putih), tidak mengganti panel karena tidak diklik saat observasi | Tidak |
| 8 | Homepage | Meet the team | "Kestrel Works Two Plus is founded and run by the Kestrel Works Two team." dan strip foto sembilan orang | Sama, verbatim; strip foto diganti sembilan placeholder abu-abu berlabel "Team member" | Tidak — foto asli tidak bisa dipakai di file mandiri |
| 9 | Homepage | Applications open | "Applications open" dengan "Apply" | Sama; "Apply" tidak berfungsi (data-dead) | Tidak |
| 10 | Homepage | Footer | "Kestrel Works Two + you, makes" / "Kestrel Works Two ©2026" + tautan "FAQs", "Interview", "Syllabus", "Calculator", "Diversity & Inclusion", "Accessibility", "Terms & Conditions", "Privacy policy", "Instagram", "Twitter", "LinkedIn" | Sama, verbatim | Tidak |
| 11 | Homepage | Animasi | Load instan, scroll lompatan instan, hover pil tanpa perubahan, ganti tab tidak teramati (0/4) | Build sepenuhnya statis — tidak ada animasi | Tidak |
| 12 | Syllabus | Layout | Panel kiri pucat dengan pola plus biru; panel kanan biru terang; "Load Chat" dan "Back" | Sama; "Back" kembali ke homepage | Tidak |
| 13 | Syllabus | Teks | "Cohort Syllabus", paragraf pengantar, "5:30pm–7pm in your current timezone (7:30am–9am PST, 10:30am–12pm EST, 3:30pm–5pm GMT)", "Run on Mondays, Wednesdays and the occasional Thursday", "Weekly overview", "Week 1" sampai "Week 12", "Afterwards" | Sama, verbatim; kalimat "Each creator's experience…" tetap terpotong diakhiri "…" | Tidak |
| 14 | Syllabus | Daftar sesi | "Example of the sessions scheduled:" (berulang per minggu) + daftar sesi dengan durasi "90 mins" / "60 mins" / "30 mins" / "120 mins" | Sama, verbatim, daftar sesi lengkap dalam satu blok di bawah "Weekly overview" (pembagian sesi per minggu tidak tercatat di laporan, jadi tidak dikarang) | Tidak |
| 15 | Syllabus | Penutup | "Applications open" / "Would you like to join the Kestrel Works Two Plus program? Applications are now open to join our 12-week cohor" (terpotong di tengah kata) / "Apply" | Sama, verbatim, tetap terpotong di "cohor" | Tidak |
| 16 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Paragraf panjang homepage dan kalimat pembuka tiap minggu di Syllabus tampil terpotong di tampilan browser — di build tetap terpotong, tidak dilengkapi atau dikarang.
- Pembagian sesi per minggu di Syllabus tidak tercatat di laporan (hanya daftar sesi berurutan) — build menampilkan daftar sesi lengkap dalam satu blok, tanpa mengarang pembagian per minggu.
- Foto sembilan anggota tim adalah foto asli situs; build memakai placeholder abu-abu berlabel.
- Pil Funding/Support/Tools tidak diklik saat observasi — build menampilkan pil statis tanpa pergantian panel.
- Nilai CSS terminal (spinner `k-cXmMwf` 2s, fade-in `k-eyOShd` 1s delay 1s) tidak teramati sebagai gerakan di browser — hanya dicatat di section INSPEKSI TERMINAL, tidak direplika di build.
