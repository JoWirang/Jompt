# Laporan Beda — Fathom Finance Systems (gabungan No. 641)

Perbandingan antara situs asli (laporan inspeksi batch 89) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Banner atas | "Win an iPhone Duo every week. 7 phones up for grabs. Enter now" (ungu tua) | Dibangun apa adanya | Tidak |
| 2 | Homepage | H1 + hero | "The smart way to spend, save, and borrow" / "Earn Cash Back, grow your savings, and build your credit—all in one place." / "Get Fathom Finance Systems" / "Excellent" + bintang + "Trustpilot" | Dibangun apa adanya; foto hero sebagai placeholder berlabel | Tidak — foto asli tidak bisa dipakai |
| 3 | Homepage | Statistik | "$167M Cash back earned" / "2.5M+ Customers" / "4.8/5 App store rating" / reviewer "Rumer" | Dibangun apa adanya | Tidak |
| 4 | Homepage | Section fitur | "MAKE EVERY DOLLAR WORK FOR YOU", tab "Spend", "Credit", "Borrow", "Save", "Invest" | Dibangun apa adanya; tab tampil statis | Tidak |
| 5 | Homepage | Kartu menumpuk saat scroll (§8A r1, Terverifikasi, "tidak tercatat") | Kartu bawah meluncur di atas kartu atas saat scroll | Kartu memakai position sticky sehingga saling menutupi saat scroll; tanpa durasi | Tidak — §8A Terverifikasi, tanpa fill terminal (sticky, tanpa durasi CSS) |
| 6 | Homepage | Hover "Get Fathom Finance Systems" (§8A r2, BELUM) | Tanpa perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 7 | Homepage | Dropdown "Spend & Save" (§8A r3, BELUM) | Menu putih besar terbuka: Spend, Virtual Card, Metal Card, Save, High Interest Savings, Cash Back, Send, International Money Transfer, Life, Travellers, Newcomers + panel "The simple, affordable and fast way to send money to Canada and overseas."; menutupi heading hero hingga hanya "to spend, save, and borrow" terlihat | Dibangun sebagai menu interaksi (klik membuka menu berisi daftar + panel yang sama); buka/tutup instan | Tidak — §8A BELUM, slide/fade tidak teramati |
| 8 | Homepage | Header (§8A r4, BELUM) | Tetap di atas saat scroll | Header sticky di atas | Tidak — §8A BELUM (sticky, bukan gerak) |
| 9 | Homepage | Kartu tabungan | "Grow your savings" / "Earn up to 3.5% interest on your savings¹"; panel lila pucat | Dibangun apa adanya; gambar sebagai placeholder berlabel | Tidak — 6 gambar tidak tersedia di area ini (§11) |
| 10 | Homepage | Kartu cash-back | "Unlimited Cash Back" / "Earn up to 2% cash back on groceries and bills" / "Earn Cash Back"; panel mint pucat; heading sebagian tertutup kartu berikut ("Unlimited" saja terlihat) | Dibangun apa adanya; heading ditampilkan terpotong sebagai "Unlimited"; gambar sebagai placeholder berlabel | Tidak — terpotong ditampilkan terpotong (§11) |
| 11 | Homepage | Kartu cash-advance | "Instantly access up to $500 interest-free with a Fathom Finance Systems cash advance." / "Get cash now" / "Guaranteed approval, no credit check." / tombol pause | Dibangun apa adanya; tombol pause statis | Tidak — tombol pause statis (§11) |
| 12 | Homepage | Heading terpotong | Satu heading terlihat hanya sebagai "in minutes" | Ditampilkan terpotong sebagai "in minutes", tidak dilengkapi | Tidak — §11 |
| 13 | Homepage | "SIMPLE. SAFE. SECURE." | Teks terlihat di halaman | Dibangun apa adanya | Tidak |
| 14 | Homepage | FAQ | "Frequently Asked Questions" + 5 pertanyaan | Dibangun sebagai daftar pertanyaan saja; jawaban tidak tercatat di observasi | Tidak — jawaban tidak tercatat (§12) |
| 15 | Homepage | Penutup | "READY TO PAINT YOUR FINANCIAL FUTURE?" + gambar musim dingin + "Get started" | Dibangun apa adanya; gambar musim dingin sebagai placeholder berlabel | Tidak |
| 16 | /save/ (view kedua) | H1 + isi | "A SAVINGS ACCOUNT THAT ACTUALLY GROWS SAVINGS" / "Earn up to 3.5% interest on every dollar of your savings with Fathom Finance Systems." / "Earn Interest" / "Join 2 million+ Canadians" / "Earn up to 3.5% interest¹" / "Up to $100k eligible for CDIC protection²" / "No minimum balances or promotional rates" / "Calculated daily and paid out monthly" | Dibangun sebagai view kedua di file yang sama (dibuka dari menu "Spend & Save"); foto hero sebagai placeholder berlabel | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Kartu menumpuk saat scroll (§8A baris 1, Terverifikasi): TIDAK ADA fill terminal — stacking memakai `position:sticky`, tanpa durasi CSS — build memakai sticky tanpa durasi; bukan stand-in.
- Hover "Get Fathom Finance Systems" (§8A baris 2, BELUM, "tidak tercatat"): tanpa perubahan terlihat — build tanpa perubahan hover.
- Dropdown "Spend & Save" (§8A baris 3, BELUM, "tidak tercatat"): buka tanpa slide/fade teramati — build buka/tutup instan.
- Header (§8A baris 4, BELUM, "tidak tercatat"): sticky, bukan gerak — build header sticky.
- Foto hero homepage dan foto hero /save/ tidak bisa dipakai — build memakai placeholder berlabel.
- 6 gambar tidak tersedia di area savings/cash-back — kartu dibangun dengan label placeholder gambar (§11).
- Tombol pause di kartu cash-advance dibangun statis — tanpa fungsi pemutaran (§11).
- Jawaban FAQ tidak tercatat di observasi — item FAQ dibangun sebagai daftar pertanyaan tanpa jawaban (§12).
- Isi section kepercayaan selain nama reviewer "Rumer" dan isi footer tidak tercatat di observasi — tidak dibangun lebih jauh (§12).
- Tidak ada cookie notice di situs ini — tidak dibangun.
