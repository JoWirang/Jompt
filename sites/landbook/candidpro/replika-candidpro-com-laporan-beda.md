# Laporan Beda — Ridgeline 28 (gabungan No. 776)

Perbandingan antara situs asli (laporan inspeksi batch 116) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Strip atas | Strip merah muda pucat "For patients" / "For providers" | Dibangun apa adanya | Tidak |
| 2 | Homepage | Nav | Bar putih membulat, wordmark merah, "About Ridgeline 28", "Products", "Patient Store", "Doctor locator", tombol pill merah "Get your perfect smile" | Dibangun apa adanya | Tidak |
| 3 | Homepage | Hero | Kartu putih kiri + headline merah "Achieve your best smile with Ridgeline 28 clear aligners." + foto perempuan berambut gelap panjang memakai jaket denim memegang clear aligner | Dibangun apa adanya; foto diganti placeholder berlabel "[GAMBAR — woman with long dark hair in a denim jacket holding a clear aligner]" | Tidak |
| 4 | Homepage | Testimoni | "Doctors and patients are choosing Ridgeline 28" + 3 kartu terbaca (BARRETT, BAILEY, DR. MATTHEW PHILLIPS) + kartu ke-4 terpotong tidak terbaca | 3 kartu terbaca dibangun apa adanya; kartu ke-4 TIDAK dibangun (teks tidak terbaca) | Tidak |
| 5 | Homepage | Health section | "It's time for a healthier, more confident you" + "75%" + "of Americans could benefit from our comprehensive clear aligner system¹" + "Your doctor" / "Expert support" / "At-home monitoring" | Dibangun apa adanya | Tidak |
| 6 | Homepage | "Your best self. Your best health." | Section dengan heading tersebut | Dibangun apa adanya (heading saja, sesuai yang terlihat) | Tidak |
| 7 | Homepage | Signs / risks / benefits | "Signs you could benefit from Ridgeline 28" + 3 signs; "Long-term risks of misaligned teeth" + 3 risks; "Benefits of clear aligner therapy" + 3 benefits | Dibangun apa adanya | Tidak |
| 8 | Homepage | Kutipan Brian Gray | "…huge win for overall health. Don't wait to fix your misaligned teeth." (pembuka terpotong) / "Brian Gray, DDS" / "CHIEF DENTAL OFFICER AT Ridgeline 28" | Dibangun persis seperti terlihat, termasuk pembuka yang terpotong | Tidak |
| 9 | Homepage | What you get | "What you get with Ridgeline 28" + 5 item + "See how it works" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Tabel perbandingan | "Get more with Ridgeline 28", kolom "Other Aligners" / "Braces", kolom Ridgeline 28 merah; 8 baris item | Dibangun sebagai tabel dengan header 3 kolom; baris-baris item dicantumkan di kolom pertama karena penugasan kolom per baris tidak terlihat di screenshot (tidak ada centang/tanda yang dikarang) | Tidak — penugasan kolom tidak terverifikasi |
| 11 | Homepage | Concierge + signup | "Need help finding a Ridgeline 28 doctor near you?" + "Ridgeline 28 Concierge" + "Want to stay connected? Sign up for emails from Ridgeline 28!" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Footer | Kolom ABOUT Ridgeline 28 / PRODUCTS / OUR COMPANY / SUPPORT + "(855) 640-8606" + "Monday – Friday" + "9am–8pm EST" + "1. J. Dent. Res. 1996;75(2):706-713" + "© 2026 Candid Care Co. All rights reserved." | Dibangun apa adanya | Tidak |
| 13 | Homepage | Foto/icon | Blank putih/abu-abu di 2 load pertama, decode di load ke-3 | Diganti placeholder berlabel (bukan foto asli) | Tidak — §11 |
| 14 | Homepage | Hover | "Doctor locator" dan "Get your perfect smile" — tidak ada perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A r2 BELUM |
| 15 | Halaman kedua | Doctor locator | Survei eksternal s.candidco.com: "Welcome to Ridgeline 28!" / "Answer a few questions, and we'll help you find a doctor." / "Continue" | TIDAK dibangun (survei eksternal, form tidak diisi); didokumentasikan di §9 spec | Tidak — §11 |
| 16 | Homepage | Animasi §8A | r1 scroll BELUM, r2 hover BELUM, r3 foto loading BELUM, r4 carousel testimoni BELUM — durasi "tidak tercatat" | Statis, tanpa animasi | Tidak — §8A 0/4, tidak ada stand-in |

## Yang tidak bisa direplika (dan kenapa)

- Kartu testimoni ke-4 — terpotong di tepi kanan, teks tidak terbaca di screenshot mana pun, sehingga tidak dikutip dan tidak dibangun.
- Foto hero dan foto-foto section — diganti placeholder berlabel (foto asli tidak bisa dipakai; foto sempat blank di 2 load pertama).
- Form survei Doctor locator (s.candidco.com) — tidak diisi, tidak dibangun.
- §8A 0/4, semua BELUM, durasi "tidak tercatat" — tidak ada stand-in durasi pada situs ini.
- Cookie banner — tidak ada yang terlihat selama observasi.
