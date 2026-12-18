# Laporan Beda — Halcyon Co Two (gabungan No. 698)

Perbandingan antara situs asli (laporan inspeksi batch 100) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Carousel kartu fitur | Maju otomatis; 3 keadaan tertangkap (A/B/C); kartu bergeser, kartu baru masuk dari kanan | 3 keadaan A/B/C dibangun semua; rotasi otomatis dengan interval STAND-IN 8 detik/slide (dinyatakan di §11 spec + prompt + laporan ini); §8A tetap "tidak tercatat" | Tidak — stand-in dinyatakan (§11) |
| 2 | Homepage | Hover "Features" | Tanpa dropdown / tanpa perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 3 | Homepage | Hover "Seri rewards" | Tanpa perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 4 | Homepage | Video banner "Halcyon Co Two je!" | Hanya satu frame statis terlihat ("Halcyon Co Two je!" / "BUDI MURNI DIESEL & RON95" / "Siapa Halcyon Co Two dulu?") | Placeholder video berlabel, dibangun statis | Tidak — §8A BELUM |
| 5 | /serirewards | Pop-up "Welcome to Seri Rewards" | Pop-up hilang sekaligus saat X diklik | TIDAK dibangun; teks pop-up hanya di §12 spec | Tidak — §8A BELUM; pop-up ditutup via X saja |
| 6 | Homepage | Hero | "Easiest way to get your BUDI MURNI RON95 & Diesel" / "Get the Halcyon Co Two app and discover the easiest way to fuel, pay, park, and more!" / "4.9" / "243K" / "161K" | Dibangun apa adanya | Tidak |
| 7 | Homepage | "Halcyon Co Two Savers" | "Halcyon Co Two Savers" / "Now includes fuel & QuickDuit QR rewards" / "Up to 1,100 pts" / "RM60 cashback" / "UNLIMITED +2X pts" / "SUBSCRIBE FOR A 1-MONTH FREE TRIAL" / "NEW BENEFITS" | Dibangun apa adanya | Tidak |
| 8 | Homepage | "Seri Rewards" / "Fuel" | "Seri Rewards" / "Fuel" / "Pay for fuel conveniently with just one tap" / "Seri Rewards points" / "Earn & convert Seri Rewards points with Halcyon Co Two" / "Petrol credit card" / "Apply & enjoy up to 10% fuel rebates on selected cards." | Dibangun apa adanya | Tidak |
| 9 | Homepage | "Parking" / "Motor insurance" / "Road tax" | "Parking" / "Pay for street parking" / "50% cashback" / "Motor insurance" / "Compare & purchase" / "Up to RM300 cashback" / "Road tax" / "Renew road tax" / "RM5 = 1 Seri Rewards points" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Ulasan | "Hafiz Rahman" / "A brilliant app, very well made and user-friendly, that even your grandma could use it" / "Siti Hanani" / "I just started using Halcyon Co Two last month and I'm loving it! Everything is so easy, and the cashback for Halcyon Co Two Savers is real" / "Zainal" / "I am a regular user of Halcyon Co Two, and I find it easy to use and convenient" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Promosi | "Our latest promotions" / "PETRAVIA x JDR: 40% off exclusive vouchers" / "Spend min. RM5 on food delivery & enjoy 20% cashback on first-time Halcyon Co Two purchases" / "RM20 Off on your first motor insurance purchase" | Dibangun apa adanya | Tidak |
| 12 | Homepage | "Get the Halcyon Co Two app now!" | "Get the Halcyon Co Two app now!" / "Let's fuel & pay at the same time" / "Halcyon Co Two's here to help." | Dibangun apa adanya | Tidak |
| 13 | Homepage | Footer | "About us" / "Explore Halcyon Co Two" / "Support" / "Newsroom" / "Help centre" / "Careers" / "Contact us" / "Blog" / "Fuel" / "Seri Rewards" / "QuickDuit" / "Parking" / "EV charging" / "Motor insurance" / "Road tax" / "Halcyon Co Two Savers" / "Halcyon Co Two Pay" / "Privacy Policy" / "Terms of Use" / "Privacy Notice" / "© 2025 Halcyon Co Two Ventures Sdn. Bhd." | Dibangun apa adanya; "Seri rewards" membuka view kedua | Tidak |
| 14 | Homepage | Widget chat | "Hi. Do you need any help?" di kanan bawah | TIDAK dibangun; teks hanya di §12 spec | Tidak — widget chat §12 saja |
| 15 | /serirewards | Halaman kedua | "Seri Rewards" / "Triple the points, triple the happiness!" / "Earn up to 3x more Seri points when you pay with Halcyon Co Two." / "The more points you earn, the greater rewards you can unlock!" / "LEARN MORE" / "Get the Halcyon Co Two app for a seamless refuel & retail experience!" / "Your privacy matters. Learn more about how we collect data to personalise your experience in our privacy policy." / "+60 1234567890" / "DOWNLOAD VIA SMS" / "Existing physical Seri card member?" / "You can top up Halcyon Co Two with cash." / "No card, no problem." / "Existing Halcyon Co Two user?" | Dibangun sebagai view kedua di file yang sama; "+60 1234567890" dibangun verbatim (angka dummy di halaman asli) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Carousel kartu fitur (§8A baris 1, Terverifikasi, "tidak tercatat"): copy carousel 0× di HTML statis (dirender client-side oleh bundle JS) — interval asli tidak terukur dari terminal; build memakai interval STAND-IN 8 detik/slide, dinyatakan di §11 spec + prompt + laporan ini; §8A tetap "tidak tercatat". `speed: 8000` milik carousel testimonial lain (elemen berbeda) — JANGAN dipakai.
- Video banner "Halcyon Co Two je!" (§8A baris 4, BELUM): hanya satu frame statis yang terlihat — build memakai placeholder video.
- Pop-up Seri Rewards (§8A baris 5, BELUM): ditutup via X saja — pop-up tidak dibangun, teksnya hanya di §12 spec.
- Widget chat "Hi. Do you need any help?" — tidak disentuh, tidak dibangun; teksnya hanya di §12 spec.
- Nomor "+60 1234567890" di halaman Seri — dibangun verbatim; angka dummy di halaman asli.
- Teks kartu carousel yang terpotong di tepi ("Pay with Halcyon Co Two QR at prominent st", "Pay for fuel from you") — ditampilkan terpotong, JANGAN dilengkapi.
- "LOGIN" tidak diklik.
