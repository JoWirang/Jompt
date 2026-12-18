# Laporan Beda — Cinder Press Prime (gabungan No. 1044)

Perbandingan antara situs asli (laporan inspeksi batch 169) dan build replika di `index.html`. Hanya homepage yang dibangun; halaman kedua (artikel Medium) tidak teramati.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Cinder Press Prime", pil "Available for work" (abu-abu pucat, titik gelap) | Dibangun apa adanya; pil data-dead (hover tanpa perubahan terlihat) + §11 | Tidak |
| 2 | Homepage | Intro | "Hi, I'm Andy, a full-stack product designer based in London with over two decades of experience. I specialise in crafting Cinder Press Prime and intuitive solutions for mobile-first products in the finance sector." | Dibangun apa adanya | Tidak |
| 3 | Homepage | Studi kasus Credit Cards | Kartu "Credit Cards", "Cash back", "Neo Mastercard", "Scotia Momentum® Visa Infinite Card", "Excellent approval odds", judul "Launching a credit marketplace in Canada", paragraf, "View case study ↗" | Dibangun apa adanya; gambar layar aplikasi diganti placeholder [GAMBAR]; tautan "View case study ↗" data-dead (artikel tidak teramati) + §11 | Tidak |
| 4 | Homepage | SAMPLE WORK — YEO | "From secure messaging to digital payments", paragraf, "£386.43" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Fitmate | "Investment insights with TikTok-style short videos", "Personal coaching for weight loss", paragraf, "Fitmate Coach", "Program", "Lunch & dinners", 4 menu makan siang | Dibangun apa adanya | Tidak |
| 6 | Homepage | TradeStation | Judul "Enhancing the trading terminal interface and integrating" (terpotong) / "cryptocurrencies", paragraf | Dibangun terpotong apa adanya, tidak dilengkapi + §11 | Tidak |
| 7 | Homepage | CAPABILITIES | "Research & strategy", "UX research", "Product strategy", "Product discovery", "AI-powered platform to accelerate research", paragraf platform energi | Dibangun apa adanya | Tidak |
| 8 | Homepage | Panel energi | "56 Jobs", daftar pekerjaan (beberapa judul berakhir "..."), "Select your spec", daftar spec, "Dashboard", "Jobs", "Specs", "Reports", "Files", "Resources", "Guide", "Scalar Outputs Plot", "Data comparison", "Vector Outputs Plot" | Dibangun apa adanya; judul terpotong dibiarkan terpotong + §11 | Tidak |
| 9 | Homepage | Sopra — "Build your own bank" | Paragraf, panel "$Bank", "Accounts", "Individual savings", "Interest rate 1.8%", "Your account will be activated after making a minimum deposit of £100", "Add funds", "Current account", "01-23-45 1234568", "£0", "£5,555.00", "Send money", "Manage all", "Move money", "Home", "Payments", "Cards", "More", "Buy", "Sell", "BTC to ETH", "10 ETH", "0.05413 BTC", "Sam Cooper", "Thanks for coffee", "+£2.60", "Halifax", "Ref_3353274", "+£250", "Exchange rate", "1 USD = 0.7832 GBP", "Card number", "••• 1234", "Need some help? Chat with us" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Footer | Daftar layanan, "Twitter ↗", "LinkedIn ↗", "Read.cv ↗", "hello@cinderpressprime.example", "+44 7583 535 886", "Company number · 13658981", "VAT registration number · 476 2200 04", "Hatch Building, Berkshire Road, London, United Kingdom, E9 5TU", "Copyright © Cinder Press Prime Ltd. All rights reserved." | Dibangun apa adanya; tautan sosial data-dead + §11 | Tidak |
| 11 | Halaman kedua | Artikel Medium "View case study" | TIDAK teramati — Cloudflare Turnstile, checkbox diklik 3x selalu reset ke "Verifying..." lalu checkbox kosong lagi, reload sama (Ray ID a622e2ba7bbb0f85 dkk) | TIDAK dibangun; hanya tautan yang dicatat di §9/§12 spec + §11 | Tidak — tidak teramati |
| 12 | Homepage | Animasi (§8A 0/4) | Semua BELUM: hover underline (§8A r1), hover pil (§8A r2), reveal saat scroll (§8A r3), load tanpa gerak (§8A r4) | Tidak ada gerak di build; underline hover "View case study ↗" berupa swap instan tanpa transisi, sesuai status BELUM | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Artikel Medium "Launching a credit marketplace in Canada" (§9): tidak teramati karena pemeriksaan keamanan Cloudflare yang selalu reset — isinya tidak dibangun.
- Gambar layar aplikasi: hanya terlihat sebagai gambar; teks di dalam gambar yang tidak terbaca tidak dikutip; placeholder [GAMBAR] dipakai di build.
- Animasi: tidak ada yang Terverifikasi (§8A 0/4) — tidak ada gerak di build; §8A tetap "tidak tercatat".
- Anomali reload (kembali ke posisi scroll yang sama, bukan ke atas) dicatat di §11 spec; build tidak meniru perilaku reload browser.
- Tidak ada teks cookie yang terlihat di screenshot mana pun.
