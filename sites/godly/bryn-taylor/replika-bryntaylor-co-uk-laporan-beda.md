# Laporan Beda — Haven Supply House (gabungan No. 786)

Perbandingan antara situs asli (laporan inspeksi batch 118) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Strip pengumuman | "New" — "Unlimited Access to all of my Framer templates · Get bundle →" | Dibangun apa adanya | Tidak |
| 2 | Homepage | Header | Logo kotak "B", nav "Work" "Writing" "About" "Services" "Templates" "Contact", tombol "Copy email" | Dibangun apa adanya; tombol "Copy email" menampilkan "Copied" sebentar saat diklik | Tidak |
| 3 | Homepage | Hero (§8A r1) | Headline "Haven Supply House" / "Freelance product &" / "website designer", mulai abu pucat lalu hitam | Dibangun apa adanya; animasi skew 2 detik + fade-in 2,5 detik, delay 0,6 detik (fill terminal) | Tidak — fill diterapkan |
| 4 | Homepage | Hero teks | "Freelance senior product and website designer with over 12 years of experience. I've worked for dozens of leading tech companies like Monzo, Pleo, Trustpilot, and Mastercard." + "Browse templates" "Browse work" "Or book a call →" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Logo row (§8A r8) | "onzo" (terpotong kiri) "mastercard" "PLEO" "Trustpilot" "Gradient Labs" "Fy!" (terpotong kanan) | Dibangun apa adanya sebagai baris horizontal; "onzo" tidak dilengkapi | Tidak |
| 6 | Homepage | Work (§8A r2) | Grid proyek Cornerfold, Pleo, Kernel, Monzo, A1, Website templates; gambar blur → tajam saat scroll | Dibangun apa adanya; gambar sebagai placeholder berlabel [GAMBAR …] dengan fade-in 0,4 detik (fill terminal); teks di dalam gambar Pleo dikutip penuh | Tidak — fill diterapkan |
| 7 | Homepage | Ventures | Baris "Ventures" (A1, Website templates) | Dibangun apa adanya | Tidak |
| 8 | Homepage | Testimoni (§8A r3) | Tiga kutipan pembuka, terpotong; tombol "‹" "›" | Dibangun apa adanya; tombol panah mengganti kutipan di antara 3 kutipan yang terlihat; kelanjutan kutipan tidak dilengkapi | Tidak |
| 9 | Homepage | Services (§8A r4) | "Product design →" "Brand design →" "Website design →" "Framer development →"; baris terakhir terlihat mid-fade | Dibangun apa adanya; reveal baris memakai fade stand-in 0,6 detik (§11) | Tidak — stand-in §11 dipakai |
| 10 | Homepage | Templates | "Unlimited Access" $299 / "Atlas Studio" $149 / "Jonas" $129 | Dibangun apa adanya | Tidak |
| 11 | Homepage | Get in touch | Kartu gelap "Get in touch" "Have a project in mind?" + "hello@havensupplyhouse.example." + X (Twitter) / LinkedIn | Dibangun apa adanya | Tidak |
| 12 | Homepage | Writing | 7 judul artikel + filter All/Articles/Tips/Design/Framer/Webflow | Dibangun apa adanya | Tidak |
| 13 | Homepage | Email list | "Email list" + kolom "Email" + "Subscribe" + "You'll receive one email per week with no spam. Unsubscribe at any time." | Dibangun apa adanya (form non-fungsional, tanpa pengiriman) | Tidak |
| 14 | Homepage | Footer | Kolom-kolom link + "Ask AI about Haven Supply House" + "©2026 to ∞ Haven Supply House" + wordmark raksasa "Haven Supply House" | Dibangun apa adanya | Tidak |
| 15 | Homepage | Pop-up promo | "All my Framer templates for $299." "Save 90%." "Get the bundle" "No thanks, I like paying full price." — muncul sekali, ditutup dengan "×" | TIDAK dibangun sebagai pop-up (hanya dicatat di spec §12) | Tidak — sesuai §12 |
| 16 | Homepage | Dropdown Templates (§8A r6) | Dropdown besar terbuka saat hover "Templates" | Dibangun (panel muncul saat hover, berisi daftar Framer/Webflow seperti terlihat) | Tidak — §8A r6 BELUM, durasi tidak diklaim |
| 17 | Homepage | Hover Work / Copy email (§8A r5/r7) | "Work" jadi abu; "Copy email" tanpa perubahan terlihat | Hover "Work" jadi abu dibangun; "Copy email" tanpa perubahan visual | Tidak — §8A r5/r7 BELUM |
| 18 | /work | Halaman kedua | "Featured projects" "Work" "All" "Product" "Web" + gambar Pleo sebagian terlihat | Dibangun sebagai view terpisah di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Pop-up promo bundle $299 — muncul sekali lalu ditutup dengan "×" dan tidak muncul lagi; tidak dibangun sebagai pop-up di build.
- Kutipan testimoni terpotong — hanya baris pembuka yang terlihat; kelanjutannya tidak dilengkapi.
- Logo row "onzo" — nama terpotong di tepi kiri; tidak dilengkapi.
- Hover "Work" (§8A r5, BELUM), dropdown "Templates" (§8A r6, BELUM), hover "Copy email" (§8A r7, BELUM), logo row (§8A r8, BELUM): efeknya dibangun, durasinya tidak diklaim karena "tidak tercatat"; nilai terminal hanya ada di section INSPEKSI TERMINAL prompt.
- FILL yang diterapkan: §8A r1 — skew 2 detik + fade-in 2,5 detik, delay 0,6 detik; §8A r2 — blur 20px memudar 0,4 detik.
- FILL DITOLAK: §8A r4 — nilai terminal 0,4 detik hanya milik thumbnail .fade-image, bukan durasi reveal teks baris; §8A r4 tetap "tidak tercatat", build memakai stand-in §11 fade 0,6 detik.
- Stand-in yang dipakai: §8A r4 scroll reveal baris layanan — fade 0,6 detik (pilihan drafting, tertulis di §11 spec dan prompt).
- Gambar proyek dibangun sebagai placeholder berlabel [GAMBAR …] (tanpa aset eksternal).
- Tampilan selain desktop — not verified, tidak dibangun.
