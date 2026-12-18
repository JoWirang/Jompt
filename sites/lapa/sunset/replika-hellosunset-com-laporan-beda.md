# Laporan Beda — Ledgerly One (gabungan No. 850)

Perbandingan antara situs asli (laporan inspeksi batch 130) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | "Find a Deceased Person's Accounts & Settle the Estate" / "Ledgerly One searches 2,500+ banks…" / "BEGIN SEARCH" / "Trusted by 100,000+ families" | Dibangun apa adanya; foto Ledgerly One sebagai placeholder berlabel | Tidak |
| 2 | Homepage | Rating bintang | "5.0" / "★ ★ ★" dan "4.8" / "★ ★ ★" (tiga bintang untuk keduanya, seperti tertangkap) | Dibangun "5.0 ★★★" / "4.8 ★★★" apa adanya, tidak "diperbaiki" jadi lima bintang | Tidak — §11 |
| 3 | Homepage | Testimoni | 4 keluarga verbatim (Sarah M., Michael R., Jennifer L., David K.) | Dibangun apa adanya | Tidak |
| 4 | Homepage | "How Ledgerly One compares" | Hanya header kolom "Ledgerly One" / "Doing it yourself" / "Hiring a lawyer" yang tertangkap | Dibangun sebagai tabel header kolom saja, tanpa baris yang dikarang | Tidak — §11 |
| 5 | Homepage | "How it works" (homepage) | 3 langkah "01" / "02" / "03" verbatim | Dibangun apa adanya | Tidak |
| 6 | Homepage | "Everything you need to settle the estate" | 4 fitur verbatim | Dibangun apa adanya | Tidak |
| 7 | Homepage | FAQ | Hanya pertanyaan pertama yang jawabannya tertangkap | Accordion dengan jawaban hanya pada pertanyaan pertama | Tidak — §11 |
| 8 | Homepage | Hover "Pricing" / "How It Works" / "BEGIN SEARCH" / "Login" | Tidak ada perubahan terlihat | Hover tanpa gerak dibangun | Tidak — §8A r2 BELUM |
| 9 | Homepage | Foto hero Ledgerly One | Statis di semua screenshot; tidak ada zoom/Ken Burns | Placeholder foto berlabel, tanpa zoom | Tidak — §8A r3 BELUM |
| 10 | Homepage | Footer | Catatan belasungkawa + "Ledgerly One is a financial technology company, not a bank. Banking services provided by Bangor Savings Bank, Member FDIC." / "© 2026 Ledgerly One Software, Inc. All rights reserved." | Dibangun verbatim | Tidak |
| 11 | /how-it-works | Halaman kedua | "HOW IT WORKS" / "Find, Claim & Move Estate Accounts" / 5 langkah + "FRAUD PREVENTION" / "Most families find 100% of assets within 10 days" / 16 jenis aset | Dibangun sebagai view kedua | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Rating bintang (§11): hanya tiga bintang yang tertangkap untuk "5.0" dan "4.8" — dibangun apa adanya, tidak ditambah jadi lima.
- Baris isi tabel "How Ledgerly One compares" (§11): tidak tertangkap — tabel dibangun dengan header kolom saja, tanpa baris perbandingan yang dikarang.
- Jawaban FAQ selain pertanyaan pertama (§11): tidak tertangkap — accordion dibangun tanpa jawaban untuk pertanyaan lain, tanpa jawaban yang dikarang.
- Foto hero (§8A baris 3, BELUM): statis di semua screenshot — dibangun sebagai placeholder berlabel, tanpa zoom/Ken Burns. TIDAK ADA FILL terminal — tidak ada animasi scale/zoom foto hero di CSS/inline script; nilai 2,4 detik (CSS) vs 0,6 detik (JS) adalah milik slider testimoni, BUKAN foto hero.
- Fade/slide scroll (§8A baris 1, BELUM): tidak ada slide/fade tertangkap — dibangun statis. TIDAK ADA FILL terminal.
- Hover (§8A baris 2, BELUM): tidak ada perubahan terlihat — build dengan hover tanpa gerak. Nilai terminal (warna 0,3–0,8 detik, logo nav 1,2 detik) hanya di section INSPEKSI TERMINAL pada prompt, bukan kolom Durasi §8A.
- Tidak ada modal cookie di situs ini.
