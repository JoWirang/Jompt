# Laporan Beda — Primer Lab Studio (gabungan No. 574)

Perbandingan antara situs asli (laporan inspeksi batch 75) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Preloader | Layar abu gelap + "Primer Lab Studio" di tengah + kotak putih hitung mundur 30→1 (selesai dalam tunggu 15 detik) | Tidak dibangun; halaman tampil langsung | Tidak — indikator loading (§8A BELUM TERAMATI) |
| 2 | Homepage | Hero sway | Wanita di ayunan bergoyang pelan, petal + blob kuning bergeser antar screenshot | Hero tampil statis; petal dan blob kuning sebagai elemen statis berlabel | Tidak — durasi "tidak tercatat" (§8A Terverifikasi); gerak petal di JS memakai rentang acak, bukan satu angka |
| 3 | Homepage | Scroll letter reveal | Heading muncul huruf per huruf, huruf akhir pucat/transparan sampai terungkap penuh | Huruf tampil pucat lalu penuh saat section masuk view (mengikuti scroll, tanpa transisi berdurasi) | Tidak — mekanisme scroll-driven, durasi "tidak tercatat" (§8A Terverifikasi) |
| 4 | Homepage | Hover "Order your Primer Lab Studio" | Tombol emas→hitam (ganti warna) | Hover state: tombol emas menjadi hitam saat di-hover; tanpa durasi | Tidak — ganti warna (§8A BELUM TERAMATI), tanpa durasi |
| 5 | Homepage | Petal "Get your own" | Petal di bawah seat melayang antar screenshot | Petal sebagai elemen statis di bawah seat | Tidak — durasi "tidak tercatat" (§8A Terverifikasi); rentang acak, bukan satu angka |
| 6 | Homepage | Hero | Tidak ada headline teks; wordmark "Primer Lab Studio" (dot kuning di i) di atas foto layar penuh wanita di ayunan | Wordmark "Primer Lab Studio" dibangun sebagai teks (huruf i emas); foto diganti placeholder berlabel | Tidak — foto asli adalah aset gambar |
| 7 | Homepage | Diary sections | "Primer Lab Studio THE 12TH" / "A day of years past, the open fields."; "Primer Lab Studio THE 16TH" | Dibangun apa adanya; kelanjutan kalimat yang terpotong tidak dibangun | Tidak — teks terpotong tidak dilengkapi (§12) |
| 8 | Homepage | Inspired by spring days | "Inspired by spring days" + "Primer Lab Studio is an emotion suspended in time. A timeless, innocent sense of lightness. Felicità. The essence of a luminous month." + tombol SIZE + toggle nuvola/terra | Dibangun apa adanya; toggle nuvola/terra sebagai tombol statis | Tidak |
| 9 | Homepage | Get your own | "Get your own" / "Orders are finally open. Choose your preferred essence, number and become one of the 60 Primer Lab Studio owners in the world." / "Order your Primer Lab Studio" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Form enquiry | "Any questions?" / "FIRST NAME" ("John") / "EMAIL" ("hello@primerlabstudio.example") / "MESSAGE" ("Hello there…") / "Subscribe to Primer Lab Studio's journal" / "Enquire" | Dibangun apa adanya sebagai form statis (tidak diisi) | Tidak — form tidak diisi |
| 11 | Homepage | Footer | "Privacy Policy" / "Press relations" / "Terms of Use" / "Get in touch" / "©2026" / "Dreamt and handcrafted by Sublimio in Italy" | Dibangun apa adanya | Tidak |
| 12 | /pickyours | Halaman kedua | "LIMITED EDITION OF 30+30" / "Let Primer Lab Studio into your life" / "designed and handcrafted in Italy"; dua kursi (nuvola putih, terra walnut); harga di bawah fold tidak teramati | Dibangun sebagai view kedua (klik "Order your Primer Lab Studio"); kursi diganti placeholder berlabel; harga tidak dibangun | Tidak — harga tidak teramati (§12) |
| 13 | /pickyours | Entrance halaman kedua | Layar pucat kosong lalu konten fade in | View tampil langsung saat dibuka, tanpa fade berdurasi | Tidak — durasi "tidak tercatat" (§8A Terverifikasi) |
| 14 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Preloader 30→1: indikator loading (§8A BELUM TERAMATI); tidak dibangun.
- Hero sway dan petal melayang: Terverifikasi tapi durasi "tidak tercatat" — gerak petal di JS situs memakai rentang acak per elemen (bukan satu angka); build tampil statis.
- Scroll letter reveal: Terverifikasi tapi durasi "tidak tercatat" — aturan huruf-per-huruf di CSS situs ternyata berada di dalam komentar (nonaktif); build memakai pengungkapan mengikuti scroll tanpa durasi.
- Entrance halaman kedua: Terverifikasi tapi durasi "tidak tercatat"; view tampil langsung.
- Foto-foto asli (hero, kursi, diary): aset gambar; build memakai placeholder berlabel.
- Section tengah (materials, 24th, kutipan desainer): tidak legible di screenshot (dilewati satu lompatan panjang); tidak dikutip dan tidak dibangun.
- Kelanjutan kalimat yang terpotong ("The sun, calling us. Ev[…]", "Young hands running through the rosemary bush. Its fragrance, hint o[…]"): tidak dilengkapi dan tidak dibangun.
- Harga di /pickyours: di bawah fold, tidak teramati; tidak dikutip dan tidak dibangun.
- "60 Primer Lab Studio owners" vs "LIMITED EDITION OF 30+30": konsisten (30+30=60), bukan kontradiksi.
