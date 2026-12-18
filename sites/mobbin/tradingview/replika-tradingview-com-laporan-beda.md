# Laporan Beda — Ledgerly Digital (gabungan No. 651)

Perbandingan antara situs asli (laporan inspeksi batch 91) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Countdown "Sale ends in" (§8A r1, T) | Detik berdetak (09 mins → 02 mins 15 secs antar screenshot); interval 1 detik terukur dari JS situs | Countdown JS nyata, mulai dari nilai teramati "04 days 20 hours 02 mins 15 secs", berdetak tiap 1 detik | Tidak — §8A Terverifikasi, interval terisi 1 detik |
| 2 | Homepage | Dropdown "Markets" (§8A r2, BELUM) | Panel putih terbuka saat hover; slide/fade tidak teramati | Dropdown terbuka instan saat hover "Markets" | Tidak — §8A BELUM |
| 3 | Homepage | Hover "Explore offers" (§8A r3, BELUM) | Tidak ada perubahan warna atau bentuk terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 4 | Homepage | Header sticky (§8A r4, BELUM) | Header tetap terlihat di atas saat scroll (sticky) | Header sticky | Tidak — §8A BELUM |
| 5 | Homepage | Angka market (§8A r5, BELUM) | Tidak ada perubahan harga antar screenshot | Angka dibangun apa adanya seperti terlihat | Tidak — §8A BELUM |
| 6 | Homepage | Banner Cyber Monday | "Cyber Monday" / "Up to 80% OFF" | Dibangun verbatim di atas halaman | Tidak |
| 7 | Homepage | Hero Cyber Monday | "The greatest deal of the year is in its final orbit." / "Secure this offer before it's gone." / "Up to 80% off" / "+1 free month" / "Sale ends in" / "Explore offers" | Dibangun verbatim | Tidak |
| 8 | Homepage | Market summary | Tab "All", "US", "Indices", "Stocks", "Crypto", "Futures", "Forex", "Fixed income", "ETFs", "Economy", "Market highlights"; simbol US500, TECH100, IND30, JPN225, HKG50, GER40, UK100, EURUSD, BTCUSD, ETHUSD, XAUUSD, WTI, XAGUSD, NATGAS, Coffee | Dibangun apa adanya; sebagian angka terpotong di tepi kartu seperti terlihat | Tidak |
| 9 | Homepage | Community ideas | "Community ideas", "Trade ideas", "See all ideas", "Educational ideas", "Top authors", "Top stories", "Editors' picks"; judul ide "In the beginning was the Word, and the Word was with God, and the Word was God.", "John 1:1", "$BTC XME Bitcoin", "Ethereum / U.S. Dollar, 1D, COINVAULT" | Dibangun apa adanya; "1D 4h COINVAULT" tampil terpotong seperti terlihat | Tidak |
| 10 | Homepage | Most popular indicators | "200-day Moving Average", "Volume Profile Visible Range", "Volume Profile", "EMA Crossover", "Supertrend", "MACD", "Bollinger Bands", "Relative Strength Index", "Moving Average Convergence Divergence", "Alligator" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Stocks | "Most active", "Most Traded", "Most gainers", "Most losers", "All time highs", "High dividends", "Recently traded", "Top gainers"; "GPXN 191.55 +0.75%", "PIPP", "ELCR", "RVRS", "WNDW", "SOCL", "SRCH", "CHPS", "DTAL", "SLCN" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Crypto | "Bitcoin / U.S. Dollar", "Ethereum / U.S. Dollar", "BTCUSD 90,741", "ETHUSD 3,012.7", "XRPUSD 2.1694", "SOLUSD 136.28", "BNXUSD 890.8", "DOGEUSD 0.14475", "ADAUSD 0.4493" | Dibangun apa adanya | Tidak |
| 13 | Homepage | Futures / Forex / Economy / Brokers | "Futures", "Forex", "Economy", "Trade with a trusted broker", "Compare brokers", "See all brokers", "FX:EURUSD Euro / U.S. Dollar", "FXHOUSE:EURUSD", "GBPUSD", "USDJPY", "AUDUSD" | Dibangun apa adanya | Tidak |
| 14 | Homepage | Footer | "LOOK FIRST / THEN LEAP." terpotong; "MADE BY HUMANS", "MORE THAN A PRODUCT", kolom SCREENERS / HEATMAPS / CALENDARS / MORE PRODUCTS / APPS / TOOLS & SUBSCRIPTIONS / TRADING / SPECIAL OFFERS / ABOUT COMPANY / MERCH / POLICIES & SECURITY / COMMUNITY / IDEAS / LEDGER SCRIPT / BUSINESS SOLUTIONS / GROWTH OPPORTUNITIES; "© 2026 Ledgerly Digital, Inc.", "Select market data provided by Polar Data Services", "Select reference data provided by FactGrid." | Dibangun apa adanya; "LOOK FIRST / THEN LEAP." tampil terpotong, tidak dilengkapi | Tidak |
| 15 | /pricing/ | Plan | Essential $12.95/mo billed annually Save $24 a year; Plus $29.95/mo billed annually Save $60 a year; Premium $59.95/mo billed annually Save $120 a year; Ultimate $199.95/mo billed annually Save $480 a year; masing-masing "Start now" + daftar "Charts" (2/4/8/16 charts per tab, "Unlimited drawings", "Custom intervals: minutes, hours, days, weeks, months", "Bar replay") | Dibangun apa adanya sebagai view kedua | Tidak |
| 16 | /pricing/ | Bagian bawah | "Enterprise plans", "Need 100+ subscriptions? Get in touch to find the best option for your business.", "Contact sales", "Global markets in your hand", "Compare plans", "Frequently asked questions", "Gift a subscription", "Become an educational partner", "Discover what's possible" | Dibangun apa adanya | Tidak |
| 17 | /pricing/ | Hero + header | Hero Cyber Monday dan header yang sama seperti homepage | Hero dan header yang sama dibangun di view kedua | Tidak |
| 18 | Homepage | H1 | TIDAK ADA `<h1>` di HTML statis (0×) | Judul hero dan judul halaman pricing memakai div, bukan `<h1>` | Tidak |
| 19 | Navigasi antar view | Link "Pricing" di footer + "← back to homepage" di view kedua | Bukan konten situs — kontrol navigasi build untuk beralih homepage ↔ /pricing/ | Link "Pricing" ditambahkan di catatan footer; "← back to homepage" di atas view pricing | Tidak — kontrol build, bukan teks situs |

## Yang tidak bisa direplika (dan kenapa)

- Countdown (§8A baris 1, Terverifikasi): interval 1 detik TERUKUR dari JS situs — hook `useCountdown`, `setTimeout(…,r)` dengan `r=1e3`, chunk `main_page_blackfriday.27e0589a751e141d53aa.js` modul 573301, komponen `OfferCountdown` terikat class `countdown-t4spe96m` ("Sale ends in"). BUKAN stand-in: build memakai JS nyata dari nilai teramati "04 days 20 hours 02 mins 15 secs". Satu-satunya `setInterval` di HTML statis adalah ping telemetri 10 detik, BUKAN countdown — tidak dipakai.
- TIDAK ADA stand-in pada situs ini: tidak ada elemen yang memakai nilai pengganti. Dinyatakan di §11 spec dan prompt.
- Dropdown "Markets" (§8A baris 2, BELUM, "tidak tercatat"): buka tanpa slide/fade teramati — build tampil instan. Nilai terminal kandidat tidak ada yang terikat dropdown — tidak dipakai.
- Hover "Explore offers" (§8A baris 3, BELUM): tanpa perubahan — build tanpa perubahan hover. Transisi tombol `.ld-button` (`.35s ease`) dari terminal adalah nilai generik seluruh situs, bukan khusus tombol ini — tidak dipakai.
- Header sticky (§8A baris 4, BELUM): sticky bukan gerak — build sticky tanpa durasi.
- Angka market (§8A baris 5, BELUM): data live, tidak ada perubahan antar screenshot — build menampilkan angka apa adanya; tidak ada nilai terminal untuk perubahan angka market.
- Grafik/chart market asli, foto penulis ide, dan logo broker tidak bisa dipakai — build memakai placeholder berlabel [GAMBAR]….
- Tidak ada cookie banner/modal, pop-up, atau chat widget di observasi — tidak ada yang dibangun (§12).
- Footer "LOOK FIRST / THEN LEAP." tampil terpotong seperti terlihat, tidak dilengkapi.
