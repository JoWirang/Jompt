# Laporan Beda — Index Weekly North (gabungan No. 1056)

Perbandingan antara situs asli (laporan inspeksi batch 172) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Tombol hero "Sign up fo free →" (§11) | Tertulis "Sign up fo free →" — kata "for" tampil sebagai "fo" | Ditulis "Sign up fo free →" persis, typo tidak diperbaiki + §11 | Tidak — typo verbatim situs |
| 2 | Homepage | Headline hero (§6) | Headline terpecah menjadi fragmen-fragmen dengan gambar-gambar kecil di antaranya | Fragmen ditulis persis dalam urutan yang sama dengan placeholder gambar kecil di antaranya + §11 | Tidak |
| 3 | Homepage | Hover "Features" (§8A r1) | Tidak ada perubahan terlihat | Dibangun tanpa efek hover | Tidak — §8A r1 BELUM |
| 4 | Homepage | Hover tombol "Try demo project" (§8A r2) | Tidak ada perubahan terlihat | Dibangun tanpa efek hover | Tidak — §8A r2 BELUM |
| 5 | Homepage | Bagian fitur 1–6 saat scroll (§8A r3) | Bagian muncul ke tampilan saat halaman di-scroll; tidak ada perubahan satu elemen yang tertangkap | Dibangun sebagai bagian-bagian statis vertikal, tanpa animasi scroll | Tidak — §8A r3 BELUM |
| 6 | Homepage | Headline hero dan app mock-up saat load (§8A r4) | Load kedua tampak sama dengan yang pertama; tidak ada perubahan tertangkap | Dibangun statis, tanpa animasi load | Tidak — §8A r4 BELUM |
| 7 | Homepage | Teks terpotong (§11) | "Expand the templates and combine them until you get exactly where your mobile strategy is leading yo" dan "Everything you and your team need in one place: create, collaborate, and celebrate. Built for a mode" terpotong di tepi screenshot | Ditulis persis seperti tertangkap, tanpa dilengkapi + §11 | Tidak — fragmen apa adanya |
| 8 | Homepage | Mock-up aplikasi | Sebagian terbaca: "Dave" / "Welcome!" / "Start your free trial" / "Unlimited access" / "Join today" / "Try for free" | Dibangun sebagai placeholder mock-up dengan teks-teks itu persis | Tidak — hanya yang terbaca yang dibangun |
| 9 | /pricing | Halaman kedua Pricing (§9) | Heading "Pricing"; "Free" / "$0" / "Pro" / "$12" / "Business" / "$30" / "Enterprise" / "$48"; "Pay annually (save 20%)" | Dibangun sebagai view kedua di file yang sama + §11 | Tidak |
| 10 | Homepage | Warna dan tipografi | Halaman putih; headline besar gelap membulat; bagian kuning cerah, biru, dan pink; tombol pill gelap | Dibangun dengan named colors saja (tanpa kode hex) dan generic sans-serif; nilai hex/font terukur hanya di section INSPEKSI TERMINAL prompt.md | Tidak — aturan build |

## Yang tidak bisa direplika (dan kenapa)

- Animasi apa pun (§8A, 0/4, semua BELUM): tidak ada perubahan yang tertangkap antar screenshot dalam satu load — build statis, tanpa animasi; nilai durasi terminal tetap terminal-only dan tidak masuk §8A.
- Teks terpotong (§11): dua kalimat terpotong di tepi screenshot — dibangun persis seperti tertangkap, tanpa dilengkapi.
- Isi halaman Pricing di luar §9: tidak teramati — tidak dibangun.
- Tidak ada teks cookie: tidak ada banner/strip/panel cookie yang terlihat — tidak ada yang dibangun.
