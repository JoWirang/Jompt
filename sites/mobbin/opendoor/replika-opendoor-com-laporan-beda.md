# Laporan Beda — Northstack Nine (gabungan No. 700)

Perbandingan antara situs asli (laporan inspeksi batch 100) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Counter "customers served" | Angka berubah dari "314,492 customers served" (load 1–2) menjadi "314,493 customers served" (kemudian) | Angka terakhir teramati 314.493 dibangun sebagai teks statis "314,493 customers served" + §11 (counter live, bertambah) | Tidak — §8A r1 Terverifikasi, durasi "tidak tercatat" (mekanisme digit-roll TERPETAKAN, BUKAN fill angka) |
| 2 | Homepage | Hover "Mortgage" | Latar pill abu-abu pucat muncul di belakang kata | Hover menampilkan latar pill abu-abu pucat | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover "Sell" | Tidak ada perubahan yang terlihat di screenshot | Tanpa perubahan saat hover | Tidak — §8A r3 BELUM |
| 4 | Homepage | Video keluarga Ellery | Kartu video dengan kontrol "Pause video" dan "Unmute"; hanya satu frame statis yang terlihat di screenshot | Placeholder video + label "Video placeholder — Ellery family customer story" + kontrol "Pause video · Unmute" + §11 | Tidak — §8A r4 BELUM; video asli tidak bisa di-embed |
| 5 | Homepage | Spinner tombol alamat | Spinner loading terlihat, lalu ikon kaca pembesar | Tombol "Search" statis (tanpa spinner) | Tidak — §8A r5 BELUM |
| 6 | Homepage | Strip promo biru | "Our lowest mortgage rates. See them now" dengan X — load 1 tidak ada, load 2–3 ada | Strip dibangun ada (menetap, 2 dari 3 load) + §11; X menutup strip | Tidak |
| 7 | Homepage | Hero | "Your home. Your options." / "Get a cash offer, or list your home with an agent — your move, your way." / "Enter your home address" (kosong) / "Takes 2 minutes \| Your information stays private" / "4 stars on ReviewHub" / "2x faster to sell to Northstack Nine" / "Hear from families who chose Northstack Nine" | Dibangun apa adanya; field alamat kosong | Tidak |
| 8 | Homepage | Selling | "Selling your home shouldn't take over your life." / "Selling is simple with Northstack Nine" / "Cash offer in days" / "Move on your timeline" / "No fees, no commissions" / "Your way. Your move." / "3 ways to sell your home, your way." | Dibangun apa adanya; foto rumah diganti label placeholder | Tidak |
| 9 | Homepage | Cash Now More Later | "Cash Now More Later" + deskripsi time machine + timeline Day 1 / Day 14 / Day 45 / Day 48 + "Northstack Nine vs. Traditional" + "First day in the new house!" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Explore mortgages | "Explore mortgages with Northstack Nine" / "The Northstack Nine mortgage experience" / "Skip the paperwork and the guesswork. Our transparent mortgage calculator" [terpotong] / "How much is your home worth?" / "Get your free home value estimate" | Dibangun apa adanya; teks ditampilkan terpotong | Tidak |
| 11 | Homepage | FAQ | "Have questions? We have answers." + 5 pertanyaan; jawaban tidak terlihat | Pertanyaan saja yang dibangun, tanpa jawaban | Tidak — jawaban tidak terlihat |
| 12 | Homepage | CTA bawah | "Get a cash offer." / "Enter your home address" (kosong) | Dibangun apa adanya; field kosong | Tidak |
| 13 | Homepage | Footer | Kolom tautan + "©2026 Northstack Nine \| All rights reserved." | Dibangun apa adanya | Tidak |
| 14 | /mortgage/ | Halaman kedua | "Get one of the country's lowest mortgage rates" / "Plus exclusive 5/6 ARM rates as low as 6.125% (6.427% APR) on select homes.*" / "Rate details" / "Start your mortgage application" / "Find your rate" / "See homes with special rates" / "Our rates. Your home." / "Buying an Northstack Nine home" / "Location" / "Fairhaven, TX" / "6.625 / 6.632%" / "Rate / APR" / "$2,305" [terpotong] | Dibangun sebagai view kedua di file yang sama (klik "Mortgage"); rate dibangun apa adanya + §11 (rate live) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Counter (§8A baris 1, Terverifikasi, durasi "tidak tercatat"): counter live bertambah di situs asli — build menampilkan angka terakhir teramati 314.493 sebagai teks statis + §11. Mekanisme digit-roll translateY TERPETAKAN dari terminal (kolom span digit 0–9, inline `transform: translateY(-Nem)`), tapi tidak ada durasi CSS untuk counter — durasi tetap "tidak tercatat", BUKAN fill angka.
- Video keluarga Ellery (§8A baris 4, BELUM): hanya satu frame statis yang terlihat di screenshot — build sebagai placeholder video + §11; video asli tidak bisa di-embed.
- Rate mortgage halaman kedua (§9): "6.125% (6.427% APR)", "6.625 / 6.632%", "$2,305" adalah rate live — dibangun apa adanya + §11.
- Jawaban FAQ — hanya pertanyaan yang terlihat di screenshot — tidak dibangun.
- Tidak ada cookie banner, pop-up, atau modal di situs ini.
