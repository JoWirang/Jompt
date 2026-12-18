# Laporan Beda — Harbor Craft Collective (gabungan No. 716)

Perbandingan antara situs asli (laporan inspeksi batch 104 + addendum Env 2) dan build replika di `index.html`. Situs PARTIAL: homepage hanya header + foto hero + footer di Env 1 dan Env 2.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Harbor Craft Collective" / "About" / "Residential" / "Business" / "Sustainability" / "Resources" / "Careers" / "Investors" / "Log in" / tombol pink "Contact us" | Dibangun apa adanya | Tidak |
| 2 | Homepage | Hover "About" (§8A r3) | Garis bawah hitam tipis muncul di bawah tautan; tanpa gerak | Hover menampilkan garis bawah yang sama | Tidak — §8A r3 BELUM |
| 3 | Homepage | Hover "Contact us" (§8A r4) | Tidak ada perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A r4 BELUM |
| 4 | Homepage | Menu About (§8A r2) | Klik "About" membuka panel: "About us" / "Our strategy" / "Our leadership" / "Generation" / "Newsroom" / "Social impact" / "Investors" / "Careers" / "A NEW ERA OF ENERGY" / "Learn about our vision for a smarter, brighter future" | Klik "About" membuka panel yang sama; klik "About us" membuka view About Us | Tidak — §8A r2 BELUM |
| 5 | Homepage | Hero (§8A r1) | Foto sangat besar: dinding putih dan abu pucat berlubang, huruf "Harbor Craft Collective" tiga dimensi putih besar, gugusan kubus pink terang, biru, hijau, dan kuning di kanan atas; tanpa teks headline | Dibangun sebagai placeholder berlabel [GAMBAR foto hero — ...] | Tidak |
| 6 | Homepage | Area utama (§8A r1) | Putih kosong di semua load (Env 1: 2 load; Env 2: 3 load + kunjungan ulang, tunggu sampai 60 detik); halaman tidak bisa di-scroll | Dibangun sebagai pita putih kosong, sesuai keadaan teramati; dinyatakan di §11 spec + prompt + laporan ini | Tidak — PARTIAL teramati |
| 7 | Homepage | Footer | "© 2026 Harbor Craft Collective Energy, Inc. All Rights Reserved." / "Legal" / "Privacy rights & requests" / "Suppliers" / "Energy policy" / "Your Privacy Choices" + 5 ikon sosial lingkaran | Dibangun apa adanya; ikon sosial sebagai teks label | Tidak |
| 8 | About Us | Bilah utilitas + navigasi | "INVESTORS" / "CAREERS" / "NEWSROOM" / "CUSTOMER LOGIN" / kotak pencarian "Enter Search..." / tombol "Contact us" lavender | Dibangun sebagai view kedua di file yang sama | Tidak |
| 9 | About Us | Hero + intro | "About Us" + 2 paragraf intro | Dibangun apa adanya; foto hero sebagai placeholder berlabel | Tidak |
| 10 | About Us | "Harbor Craft Collective BY THE NUMBERS" (§8A r6) | "Fortune 500 company" / "~16,000 employees" / "8M+ customers" / "25 GW of power generation" / "One of TIME's World's Best Companies (2024)" / "2025 Newsweek – America's Most Responsible Companies" / "~$7.3M donated through Harbor Craft Collective charitable giving in 2024*" / "~57K hours volunteered" / "Data from 01/01/2024 - 12/31/2024" — angka statis, tidak ada count-up | Dibangun sebagai angka STATIS, dinyatakan di §11 spec + prompt + laporan ini; §8A tetap "tidak tercatat" | Tidak — §8A r6 BELUM |
| 11 | About Us | "Our brands" | "From energy products to home tech, our brands deliver for customers and partners across the United States and Canada." + 12 wordmark: "Harbor Craft Collective" / "reliant" / "vivint" / "direct energy" / "Green Mountain Energy" / "XOOM energy" / "DISCOUNT POWER" / "cirro ENERGY" / "Stream" / "Harbor Craft Collective Protects" / "Allied Warranty" / "CPower" | Dibangun apa adanya; baris ketiga logo yang terpotong di screenshot tidak dibangun | Tidak |
| 12 | About Us | Sustainability / Talent & culture / Community & philanthropy | "Sustainability" + paragraf + "Find out more →" / "Talent & culture" + paragraf + "Explore life at Harbor Craft Collective →" / "Join our team →" / "Community & philanthropy" + paragraf + "See our impact →" | Dibangun apa adanya; foto sebagai placeholder berlabel | Tidak |
| 13 | About Us | "Get to know us better" | 6 kartu: "Newsroom" / "Insights" / "Awards" / "Harbor Craft Collective Stories" / "Investors" / "Careers" + deskripsi dan tautan panah masing-masing | Dibangun apa adanya | Tidak |
| 14 | About Us | Footer | "Ready to talk to an energy expert?" / "Whatever you need, we're here to help." / "Contact us" / "ABOUT" / "OUR OFFERINGS" / "FOLLOW US" + tautan masing-masing | Dibangun apa adanya | Tidak |
| 15 | About Us | Header saat scroll (§8A r7) | Header keluar dari layar saat scroll; tidak ada gerak sticky tertangkap | Header view kedua tidak dibuat sticky | Tidak — §8A r7 BELUM |

## Yang tidak bisa direplika (dan kenapa)

- Area utama homepage (§8A baris 1, BELUM): TIDAK ADA KONTEN YANG TERAMATI — area utama putih kosong di Env 1 (2 load) maupun Env 2 (3 load + kunjungan ulang, tunggu sampai 60 detik); halaman tidak bisa di-scroll. Build mempertahankannya kosong, dinyatakan di §11 spec + prompt + laporan ini. Bukan konten yang hilang karena kelalaian drafting.
- Angka "Harbor Craft Collective BY THE NUMBERS" (§8A baris 6, BELUM): tidak ada count-up yang tertangkap — angka dibangun sebagai angka STATIS, dinyatakan di §11 spec + prompt + laporan ini; §8A tetap "tidak tercatat".
- Teks panel cookie kiri bawah ("By continuing to use our website, you agree to our cookie policy and privacy policy." / "Accept") — TIDAK dibangun; panel cookie/privacy tidak pernah direplika di build; teksnya di §12 spec.
- Catatan kaki seksi angka ("[terpotong]tions. Does not include employee donations.") — sebagian tertutup panel cookie, ditampilkan terpotong, tidak dilengkapi.
- Baris ketiga logo merek — terpotong di tepi screenshot [terpotong], tidak dibangun.
- Foto hero dan foto-foto halaman About Us — dibangun sebagai placeholder berlabel, bukan foto asli.
- Load homepage (§8A r1, BELUM): render tertunda (putih kosong lalu header/hero/footer muncul) adalah kegagalan render, bukan animasi — tidak ada nilai durasi yang diisi §8A (terminal: tidak ada `animation`/`@harborcraftcollective` di CSS; `#hero` tanpa transition).
