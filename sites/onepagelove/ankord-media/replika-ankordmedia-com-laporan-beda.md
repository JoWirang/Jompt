# Laporan Beda — Note & Type Co (gabungan No. 930)

Perbandingan antara situs asli (laporan inspeksi batch 146) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Headline typewriter (§8A r1) | Frasa berubah antar screenshot + fase hapus kosong tertangkap (Terverifikasi) | Dibangun sebagai typewriter dengan timing terukur: ketik 55 ms/karakter, hapus 28 ms/karakter, jeda antar frasa 350 ms, tahan frasa penuh 1800 ms, tunggu awal 1800 ms, kursor blink 1 detik steps(2,end) | Tidak |
| 2 | Homepage | Baris marquee portfolio (§8A r2) | Tanpa perubahan posisi antar screenshot dekat (BELUM) | Dibangun statis (tanpa gerak) | Tidak — nilai terminal-only 110/60 detik JANGAN dipakai, baris BELUM |
| 3 | Homepage | Hover "Services" (§8A r3) | Menu tetap collapsed, tanpa gerak (BELUM) | Menu collapsed, tanpa dropdown | Tidak |
| 4 | Homepage | Hover "Book a Call" (§8A r4) | Tidak ada perubahan yang terlihat (BELUM) | Tanpa perubahan saat hover | Tidak |
| 5 | Homepage | Section reveal (§8A r5) | Scroll-driven, tidak ada mid-transition tertangkap (BELUM) | Tidak dibangun sebagai animasi | Tidak |
| 6 | Homepage | Kartu cookie (§8A r6) | Muncul tertunda antar observasi (BELUM) | TIDAK dibangun; teks di §12 | Tidak |
| 7 | Homepage | Hero | "Design and development for startups and enterprise", subteks, "Book a Call", "View Our Work" | Dibangun apa adanya; frasa kedua typewriter hanya sampai "SEO and AEO optimization for ev" (terpotong, tidak dilengkapi) | Tidak |
| 8 | Homepage | Portfolio | "Swayline Law", "NORSKIN", "The Cornerstone Book", "Elara Skin Care", "Kit R.", "Fifty Barrel", "Clearspan", "Rootline Genomics", "Scriptwell", "Elara Skin Care", "NORSKIN" | Dibangun sebagai dua baris kartu statis dengan nama-nama verbatim | Tidak |
| 9 | Homepage | Testimoni | "Trusted by many clients" + 3 testimoni terbaca jelas (Rafe Delgado, Dina Ravenhall, Cora Steen) | Dibangun apa adanya (3 testimoni) | Tidak |
| 10 | Homepage | FAQ | "Frequently Asked Questions", "Still have questions? We have answers.", 8 pertanyaan | Dibangun sebagai daftar pertanyaan saja (jawaban tidak terlihat di screenshot) | Tidak |
| 11 | Homepage | Call to action | "Have a project in mind?", "Book a 30-minute call with Mattias to talk through your project, timeline and budget.", "Book a Call", "View Pricing" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Footer | "Note & Type Co", kolom link, "©2026 Note & Type Co, LLC", "Privacy", "Terms", "Cookies Policy", "Accessibility", "Cookie Preferences" | Dibangun apa adanya | Tidak |
| 13 | Pricing | Halaman kedua | "We Cover All Your Creative Needs", "One Fixed Monthly Rate", "Website & Search" $5,000/bulan, "Growth" $10,000/bulan, "Head of Technology & Marketing" $15,000/bulan, "Website Build" $10,000 sekali, "Hosting & Care" $500/bulan | Dibangun sebagai top view | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Kartu cookie gelap kiri-bawah — TIDAK dibangun; teksnya hanya di §12.
- Section services/reviews antara hero dan portfolio — dilewati lompatan scroll besar, TIDAK dikutip/dibangun (§11).
- Frasa kedua typewriter "SEO and AEO optimization for ev…" terpotong di screenshot — ditampilkan terpotong, JANGAN dilengkapi (§12).
- Jawaban FAQ tidak terlihat di screenshot — hanya pertanyaan yang dibangun.
- Kartu testimoni tambahan bertipe kecil tidak ditranskrip satu per satu — hanya tiga testimoni yang terbaca jelas yang dibangun.
- Marquee portfolio 110/60 detik adalah nilai terminal-only untuk baris BELUM — tidak dipakai di §8A dan tidak dibangun sebagai gerak.
