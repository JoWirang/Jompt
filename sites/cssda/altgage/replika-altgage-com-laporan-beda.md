# Laporan Beda — Beacon Wealth (gabungan No. 950)

Perbandingan antara situs asli (laporan inspeksi batch 150) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Marquee "Save money with Beacon Wealth" + koin hijau | Teks bergeser ke kiri antar dua observasi; koin bergeser ke kiri juga | Marquee JS ASLI: durasi dihitung saat render dari lebar konten/viewport yang terukur (rumus 20 × (lebar konten / lebar viewport) detik, desktop) + §11; koin dibangun bergeser ke kiri sesuai observasi | Tidak — §8A r1 Terverifikasi, durasi terisi dari terminal |
| 2 | Homepage | Badge melingkar hero | Orientasi teks identik antar observasi, tidak ada rotasi terlihat | Dibangun STATIS sesuai observasi + §11; konflik kode (rotate360 12 detik) vs observasi dicatat di §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Chat widget | Absen di load 1, muncul dari load 2 ("Hi there! Have a question? Chat with us here.") | TIDAK dibangun — teks §12 saja (aturan chat widget §12 only); muncul dari load 2 dicatat di §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover footer links | "Privacy Policy" hanya mendapat underline, perubahan instan tanpa gerak | Dibangun underline saat hover (instan) + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | Typo "verfied" | "Bank statements verfied and sourced" (tertulis "verfied" di halaman) | Dibangun verbatim "verfied" + §11 — TIDAK diperbaiki | Tidak |
| 6 | Homepage | Timeline hari 1–15 | Kartu timeline hari 1–15, beberapa hari bukan link; hari 1: "Upload a signed contract" + "Once you upload a signed contract, you'll receive initial disclosure and your official loan estimate" | Dibangun daftar hari 1–15 bernomor tanpa tautan + §11; hanya teks hari 1 yang teramati yang dibangun | Tidak |
| 7 | Homepage | Kartu produk | 4 kartu: "Tap your equity", "Refinance on time", "Smart prepayments", "Backup retirement" + teks masing-masing (beberapa terpotong) | Dibangun apa adanya, teks terpotong TIDAK dilengkapi | Tidak |
| 8 | Homepage | Economy Rates | "Economy Rates, First Class Service", "Don't pay sticker price for your mortgage", "Optimized options for every situation", "Get approved in 1-day", "Get Approved", lender "EQM", "Orbit Pro", "newcrest", "PENNYLANE" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Every home has a story | Marisol, Tava and Cal, Ron and Melia, Casey Linden + teks/kota masing-masing (beberapa terpotong) | Dibangun apa adanya, teks terpotong TIDAK dilengkapi | Tidak |
| 10 | Homepage | Apply Today | "Same Day Preapproval" vs "Underwritten Approvals", "Close in 15 days", "Buying a home is exciting, and we believe financing shouldn't hold you back. Once you sign initial d…" (terpotong) | Dibangun apa adanya, teks terpotong TIDAK dilengkapi | Tidak |
| 11 | Homepage | See Today's Rates / Get Pre-approved / Home Equity / Boost Credit | "See a real quote in 15 seconds and compare down payment options. SSN not needed! G…" (terpotong), "Get pre-approved for an affordable mortgage today. It only takes 10 minutes to appl…" (terpotong), "Choose between FICOand VantageScore and request a rapid rescore!" | Dibangun apa adanya, verbatim termasuk "FICOand" | Tidak |
| 12 | Homepage | Footer | Daftar pinjaman 8 kolom, "NMLS 0000000", "100 Example Rd, Fairview, ST 00000", "Terms and Conditions", "Privacy Policy", "Design: Studio Fernway" | Dibangun apa adanya | Tidak |
| 13 | /blog | Halaman kedua Blog | "The beaconblog.", "Featured", "PMI: What it is, when it ends, and how to remove it", "September 12, 2025", "By Beacon Wealth", "Read article", "Categories", "First-time homebuyers", "Home Equity", "Refinancing", "Extra Payments" | Dibangun sebagai view kedua di file yang sama (top view) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Badge melingkar (§8A r2, BELUM): KONFLIK — kode `rotate360` 12 detik linear infinite vs observasi badge tidak berputar; build STATIS sesuai observasi + §11; §8A tetap BELUM.
- Chat widget (§8A r3, BELUM): widget pihak ketiga eksternal, muncul dari load 2 — teks §12 saja, TIDAK dibangun (§11).
- Hover underline (§8A r4, BELUM): perubahan instan, tidak ada nilai hover underline spesifik di terminal — dibangun underline instan.
- Arah koin marquee (§11): kode menyebut marquee koin `direction="right"`, observasi koin bergeser kiri (kemungkinan flip ScrollTrigger saat arah scroll berbalik) — build mengikuti observasi (kiri) + §11.
- Detik absolut marquee (§8A r1): rumus 20 × (lebar konten / lebar viewport) detik — detik absolut bergantung lebar render, jadi build menghitungnya saat render dari lebar terukur, bukan angka tebakan.
- Typo "verfied" (§11): dibangun verbatim, TIDAK diperbaiki.
- Teks terpotong (§12): semua teks dengan "…" ditampilkan terpotong, JANGAN dilengkapi.
- Tidak ada cookie banner, strip, atau modal di homepage maupun halaman blog.
