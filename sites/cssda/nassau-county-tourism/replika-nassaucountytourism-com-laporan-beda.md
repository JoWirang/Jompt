# Laporan Beda — Passage Co (gabungan No. 934)

Perbandingan antara situs asli (laporan inspeksi batch 147) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Passage Co Long Island", "Explore", "Events", "Stay", "Plan Your Trip", "Trip Ideas", "Business", "Meetings", ikon kaca pembesar, "EN" | Dibangun apa adanya | Tidak |
| 2 | Homepage | Hero | Foto kastil dan pepohonan musim gugur; "More" / "Passage Co," / "Long Island" / "to explore"; "EXPLORE ARTS & CULTURE" | Foto dibangun sebagai placeholder berlabel [GAMBAR ...]; teks dibangun apa adanya; "More"/"to explore" memakai huruf cursive generik | Tidak |
| 3 | Homepage | Intro | "There's so much" / "more" / "to explore"; "Explore" / "Plan Your Trip" / "Explore Passage Co's Fall 2026 Guide" / "Get Help Planning" | Dibangun apa adanya | Tidak |
| 4 | Homepage | Artikel | "LuminoCity Light Up the Season at Eisenhower Park" / "Fall Date Guide: 10 Date Ideas in Passage Co" / "Celebrating 90 Years of Military Excellence at the American Airpower Museum" / "RAF 16" | Judul dibangun apa adanya (hanya judul yang tertangkap; isi artikel tidak dibangun — §12) | Tidak |
| 5 | Homepage | Acara | "Upcoming Events"; "NOV 30" / "TUESDAY"; "DEC 5" / "FRIDAY"; "DEC 5" / "SATURDAY"; "VIEW ALL EVENTS" | Dibangun apa adanya (hanya tanggal + hari yang tertangkap; judul acara tidak terlihat) | Tidak |
| 6 | Homepage | Peta | "GETTING HERE"; "What to Do & See" / "Arts & Culture" / "Outdoor Adventures" / "Family Fun" / "Shopping" / "Dining & Nightlife" | Dibangun apa adanya; gambar peta sebagai placeholder berlabel | Tidak |
| 7 | Homepage | Panel cuaca | "10:28 am, Nov 28, 2026", "48 °F", "Overcast Clouds", "Humidity 69%", "Pressure 1003 mb", "Wind 19 mph", "Clouds 100%", "Sunrise 6:57 am", "Sunset 4:30 pm" | Dibangun APA ADANYA, termasuk tanggal/jam basi (observasi 29 Nov) — §11 | Tidak |
| 8 | Homepage | Footer | "Subscribe to our eNewsletter for travel tips, news, updates and events!", "Passage Co Long Island", "more to explore", "CORPORATE", "EXPLORE", "MORE INFORMATION", "SOCIAL NETWORKS", "Terms and Conditions", "Privacy Policy", "Cookie Policy", "© 2026. All rights reserved." | Dibangun apa adanya | Tidak |
| 9 | Homepage | Bubble "AI Tour Guide" | Muncul tertunda (tidak ada di capture pertama load 1) | Dibangun hadir — §11 | Tidak |
| 10 | Homepage | Panel cookie | Gelap kiri-bawah; collapsed saat pertama muncul (load 1), expanded dengan checkbox di load 2 / reload akhir | TIDAK dibangun — §12 saja (aturan program: banner cookie tidak pernah dibangun); state berbeda antar load didokumentasikan di §11 | Tidak |
| 11 | Homepage | Hero (§8A r1) | Foto identik 4 detik apart, tanpa gerak | Dibangun statis, tanpa gerak | Tidak — §8A r1 BELUM |
| 12 | Homepage | Hover (§8A r2/r3) | "Explore"/"Events": tidak ada dropdown, tidak ada perubahan terlihat | Dibangun tanpa efek hover | Tidak — §8A r2/r3 BELUM |
| 13 | Events | Halaman kedua | Hero foto kerumunan konser, "Events in", "Passage Co", "FILTERS", "ALL CATEGORIES", "ALL LOCATIONS", "Events by Month", "Dec 2026", "Nov 2026", "Jan 2027", "Feb 2027", "March 2027", "SEARCH BY KEYWORD" | Dibangun sebagai top view di file yang sama (data-dead nav) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Panel cuaca menampilkan "Nov 28, 2026" / "10:28 am" padahal observasi 29 Nov 2026 — data basi; dibangun apa adanya sesuai screenshot (§11).
- Panel cookie TIDAK dibangun (aturan program: banner cookie §12 saja); state berbeda antar load didokumentasikan di §11 (collapsed load 1; expanded dengan checkbox ("STRICTLY NECESSARY", "PERFORMANCE", "TARGETING", "FUNCTIONALITY") di load 2 / reload akhir).
- Bubble "AI Tour Guide" muncul tertunda — dibangun hadir (§11).
- Panel cookie kecil di kiri-bawah — TIDAK dibangun (§12).
- Isi detail artikel — hanya judul yang tertangkap, tidak dibangun (§12).
- Judul acara per tanggal di "Upcoming Events" — tidak ada judul acara yang terlihat, tidak dibangun (§12).
- Gambar peta "GETTING HERE" — placeholder berlabel, bukan peta asli (§12).
- Hover (§8A r2/r3, BELUM): tidak ada perubahan terlihat — build tanpa efek hover.
- Semua durasi §8A "tidak tercatat"; nilai terminal r2 (dropdown 0,3 detik) adalah kandidat terminal-only dan tidak dipakai sebagai fill.
- Tidak ada stand-in durasi/interval lain di build situs ini.
