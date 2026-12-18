# Laporan Beda — ArcadeNine Group (gabungan No. 777)

Perbandingan antara situs asli (laporan inspeksi batch 116) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Logo hijau kotak tanda dolar putih, pill hijau "Sign up →", pill hitam "Log in", tombol menu bundar hitam | Dibangun apa adanya | Tidak |
| 2 | Homepage | Hero | Headline hitam sangat besar "ArcadeNine Group App grows with your family" + foto hero besar (layar ponsel di atas latar hijau terang dan pink), blank di 2 load pertama | Dibangun apa adanya; foto hero diganti panel hijau dengan kartu layar ponsel berisi teks yang terlihat ("Family", "Lucy Hills", "$10.50", "Peter Hills", "$141.40", "Resources for spon…", "$842", dst.) | Tidak |
| 3 | Homepage | Disclaimer | "ArcadeNine Group App is a financial services platform, not a bank. Banking services provided by ArcadeNine Group App's bank partners. Prepaid debit cards issued by Sutton Bank, Member FDIC. Debit cards issued by The Bancorp Bank N.A., Member FDIC." | Dibangun apa adanya | Tidak |
| 4 | Homepage | Manage money | "Manage money together" + 4 item | Dibangun apa adanya | Tidak |
| 5 | Homepage | Ages | "Still ArcadeNine Group App, just designed for different ages" + 2 kartu ("Managed accounts for kids 6-12¹", "Sponsored accounts for teens 13+²") + "Learn more" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Fitur | Carousel 3 fitur (BUILT-IN SECURITY, SPENDING LIMITS, MONEY TOOLS), masing-masing dengan tombol "Pause"; teks terpotong ("Anything else that's restri…", "they can set g…") | Dibangun sebagai toggle klik (klik tab untuk berganti fitur, tanpa auto-advance — sesuai koreksi terminal); teks terpotong dibangun sebatas yang terlihat | Tidak |
| 7 | Homepage | Tombol "Pause" | Tiga tombol "Pause", satu per fitur | Dibangun sebagai tombol yang menjeda/melanjutkan siklus kartu notifikasi; label berubah menjadi "Play" saat dijeda (kontrol video standar). Koreksi terminal: di situs asli tombol ini adalah kontrol play/pause video background, BUKAN carousel | Tidak — §11 |
| 8 | Homepage | Security | "ArcadeNine Group App is built for security" + "Real-time transaction alerts" / "24/7 fraud monitoring" / "Card lock and security lock" + "Send" / "Request" / "Verify login activity" / "Last active today at 4:21 PM" / "Web browser" / "Near Honolulu, HI, United States" / "Passkey created by Andrew's Mac" / "Lock card" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Kartu notifikasi | Kartu-kartu bertumpuk "New payment activity" dengan nominal berbeda antar view ($631 / $172 / $220) | Dibangun sebagai tumpukan 3 kartu dengan siklus JS yang mengganti kartu tampil setiap 5 detik — STAND-IN (§11). Di situs asli nominal itu adalah frame di dalam video background yang loop, bukan teks DOM/carousel; durasi siklus asli tidak terukur | Tidak — stand-in tercatat §11 |
| 10 | Homepage | Common questions | "Common questions" + 8 pertanyaan (tanpa jawaban yang terlihat) | Dibangun sebagai daftar pertanyaan saja | Tidak |
| 11 | Homepage | Explore more | "Explore more" + 3 kartu ("Save on everyday spending" / "Order a ArcadeNine Group App Card and make it yours" / "Bank4 on your terms—without all the fees") | Dibangun apa adanya | Tidak |
| 12 | Homepage | Closing + footer | Section hitam "ArcadeNine Group App makes money simple" + "5★" / "9.9m+" / "4.5★" + "Sign up now →" + telepon "1 (800) 969-1940" + "8AM to 9:30PM ET" + "Chat with us" + tautan footer | Dibangun apa adanya | Tidak |
| 13 | Homepage | Gambar besar | Blank pada tampilan pertama, baru termuat saat scroll/kunjungan ulang | Diganti placeholder/panel berlabel (bukan gambar asli) | Tidak — §11 |
| 14 | Homepage | Hover | "Sign up" dan "Log in" — tidak ada perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A r3 BELUM |
| 15 | Halaman kedua | /ArcadeNine Group/for-kids | Hanya "ArcadeNine Group App accounts for kids 6-12¹" yang terlihat; sisa halaman blank putih | TIDAK dibangun; didokumentasikan di §9 spec | Tidak — §11 |
| 16 | Homepage | Animasi §8A | r1 gambar blank BELUM, r2 kartu notifikasi Terverifikasi (durasi "tidak tercatat"), r3 hover BELUM, r4 carousel "Pause" BELUM | Kartu notifikasi bersiklus dengan stand-in 5 detik; sisanya statis | Tidak — §8A 1/4, stand-in tercatat |

## Yang tidak bisa direplika (dan kenapa)

- Heading FDIC "FDIC insurance for up to $250,000" beserta isi teksnya, dan footnote bernomor 1–4 di bagian paling bawah — tidak terbaca secara jelas di screenshot mana pun, sehingga TIDAK dikutip.
- Gambar hero dan gambar-gambar besar section — diganti placeholder/panel berlabel (gambar sempat blank di load pertama).
- Halaman kedua /ArcadeNine Group/for-kids — hampir seluruhnya blank, hanya headline yang terlihat; tidak dibangun.
- Durasi siklus kartu notifikasi asli — tidak terukur (nominal adalah frame video background yang loop; durasi = durasi video, src tidak ada di file homepage). Stand-in yang dipakai: 5 detik per kartu, tercatat di §11 spec, §11 prompt, dan laporan ini.
- Cookie banner — tidak ada yang terlihat selama observasi.
