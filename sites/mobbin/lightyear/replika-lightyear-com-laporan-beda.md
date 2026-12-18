# Laporan Beda — Anchor Reserve Works (gabungan No. 642)

Perbandingan antara situs asli (laporan inspeksi batch 89) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | H1 + hero | "Better returns start with lower fees" / "€0 ETF commission" / "€0 Account fees" / "2.51% APY Savings interest" / "Get started" / ponsel "Portfolio €100,270.82" dengan grafik, sebagian terpotong di bawah | Dibangun apa adanya; ponsel sebagai placeholder berlabel, terpotong sebagian | Tidak — gambar asli tidak bisa dipakai |
| 2 | Homepage | Tabel portofolio | "AAPL Apple Inc. $261.04 +1.07%", "MSFT Microsoft Corp. $507.63 +0.39%" | Dibangun apa adanya, statis | Tidak — angka pasar live, statis di build (§11) |
| 3 | Homepage | Strip mitra | "Our partners powering the world" / "Trusted by the teams at" / "NatWest" (terpotong jadi "atWest" di tepi kiri), "citi", "J.P.Morgan", "Bolt", "Wise", "Robinhood"; strip terpotong di tepi kanan | Dibangun apa adanya; "atWest" ditampilkan terpotong | Tidak — terpotong ditampilkan terpotong (§11) |
| 4 | Homepage | Section Savings | "Anchor Reserve Works SAVINGS" / "Earn high interest on your cash" / "2.51% APY" besar / "Choose country" / "Follows the European Central Bank" / "Managed by BlackRock" / "No minimums No maximums" / "More about Savings" | Dibangun apa adanya; tab mata uang Euros/Dollars/Pounds + "Choose country" statis | Tidak — tab dibangun statis (§11) |
| 5 | Homepage | Section aset | "NOW AVAILABLE AS FRACTIONALS" / "A universe of assets, made simple" / tab "US stocks", "EU stocks", "ETFs", "Funds", "Bonds" / "4,000+ US stocks, ETFs, funds and bonds — all in one place." | Dibangun apa adanya; tab tampil statis | Tidak |
| 6 | Homepage | "Automate your investing" | "Automate your investing" / "Investing" / "Saving" / "Retirement" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Logo pers | "CNBC", "Forbes", "Bloomberg", "FT FINANCIAL TIMES", "The Telegraph" (beberapa gambar tidak tersedia, logo tetap terlihat) | Dibangun sebagai label teks | Tidak — gambar tidak tersedia (§11) |
| 8 | Homepage | "Keeping your money safe" | Teks terlihat di halaman | Dibangun apa adanya | Tidak |
| 9 | Homepage | FAQ | "Questions a curious person might ask" + 5 pertanyaan | Dibangun sebagai daftar pertanyaan saja; jawaban tidak tercatat di observasi | Tidak — jawaban tidak tercatat (§12) |
| 10 | Homepage | Penutup | "Invest smarter. Go further." / "Get started" / "or, get the app" / "Apple" / "Android" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Sections fade/slide in (§8A r1, Terverifikasi, "tidak tercatat") | Sections fade/slide in saat masuk view; durasi tidak terukur | Sections tampil tanpa animasi masuk | Tidak — §8A Terverifikasi, tanpa fill terminal (JS runtime, tanpa durasi CSS) |
| 12 | Homepage | Hover "Get started" (§8A r2, BELUM) | Tanpa perubahan terlihat; tombol tetap violet-biru terang | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 13 | Homepage | Dropdown "What we offer" (§8A r3, BELUM) | Menu putih besar terbuka, hero di belakang blur; heading "Account types", "Invest", "Earn interest"; item "Savings", "2.51%", "Stocks", "ETFs", "Funds", "Bonds", "Pies", "Personal", "Joint", "Business", "SIPP", "ISA", "JISA", "Junior ISA" | Dibangun sebagai menu interaksi (klik membuka menu berisi daftar yang sama; hero blur saat menu terbuka); buka/tutup instan | Tidak — §8A BELUM, slide/fade tidak teramati |
| 14 | Homepage | Header (§8A r4, BELUM) | Tetap di atas saat scroll | Header sticky di atas | Tidak — §8A BELUM (sticky, bukan gerak) |
| 15 | Homepage | Cookie strip (§8A r5, BELUM) | Strip kecil di bawah, tetap di bawah saat scroll; tidak menutupi halaman | Tidak dibangun; teks strip hanya di §12 spec | Tidak — banner/cookie tidak pernah di build |
| 16 | /en-eu/vaults (view kedua) | H1 + isi | "Easy access high interest Savings" / "Put your money to work in our easy access, high interest Savings." / "Get started" / "This is an investment product, so capital is at risk." / "2.51% APY" sangat besar | Dibangun sebagai view kedua di file yang sama (dibuka dari menu "What we offer" → "Savings") | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Sections fade/slide in (§8A baris 1, Terverifikasi): TIDAK ADA fill terminal — reveal digerakkan JS saat runtime, tanpa durasi terukur di CSS/HTML yang di-download — build menampilkan sections tanpa animasi masuk; bukan stand-in.
- Hover "Get started" (§8A baris 2, BELUM, "tidak tercatat"): tanpa perubahan terlihat — build tanpa perubahan hover.
- Dropdown "What we offer" (§8A baris 3, BELUM, "tidak tercatat"): buka tanpa slide/fade teramati — build buka/tutup instan; blur hero dibangun karena teramati.
- Header (§8A baris 4, BELUM, "tidak tercatat") dan cookie strip (§8A baris 5, BELUM, "tidak tercatat"): sticky/fixed, bukan gerak — build header sticky; strip cookie tidak dibangun.
- Gambar hero phone tidak bisa dipakai — build memakai placeholder berlabel, terpotong sebagian seperti teramati.
- Beberapa gambar tidak tersedia di area press logo — logo pers dibangun sebagai label teks (§11).
- Tabel portofolio dibangun apa adanya; angka pasar live bersifat statis di build (§11).
- Tab mata uang Euros/Dollars/Pounds + "Choose country" dibangun statis (§11).
- Jawaban FAQ tidak tercatat di observasi — item FAQ dibangun sebagai daftar pertanyaan tanpa jawaban (§12).
- Strip cookie tidak dibangun di build; teksnya hanya di §12 spec.
