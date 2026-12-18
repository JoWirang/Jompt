# Laporan Beda — Beacon Labs 36 (gabungan No. 691)

Perbandingan antara situs asli (laporan inspeksi batch 99) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Bar atas | "Sportsbook" / "Casino" / "Beacon Labs 36" / tombol biru "Download App" | Dibangun apa adanya | Tidak |
| 2 | Homepage | Navigasi | Logo "Beacon Labs 36", hamburger, "TOP NEWS", "GFL", "GBA", "GHL", "GLB" | Dibangun apa adanya | Tidak |
| 3 | Homepage | Banner Facebook | Banner biru "LIKE US ON FACEBOOK" / "TAP HERE" (hanya load 2) | Dibangun apa adanya | Tidak |
| 4 | Homepage | Strip skor | "GBA", "HAV 112 4:00", "COR 101 4th", "IRO 19 6:10", "CAS 12 1st", "ORC 11 6:53", "MER 7 1st", "PIK 4:30 AM", "HAL Today", "GHL", "TRB 2 7:31", "FLR 1 3rd" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Hero | Foto (blur di load 1, tajam di load 2) + headline "CFB Blitz: Westvale's reality check tops afternoon takeaways" | Foto dibangun sebagai placeholder berlabel [GAMBAR ...]; headline dibangun apa adanya; blur→tajam tidak dibangun sebagai animasi (§8A r1 BELUM) | Tidak — §8A r1 BELUM |
| 6 | Homepage | Kolom kanan | "HEADLINES" | Dibangun apa adanya (judul saja; isi kolom tertutup panel cookie, tidak terlihat) | Tidak — §12 |
| 7 | Homepage | Di bawah hero | "RELATED NEWS" / "ALL" / "ARTICLES" / "VIDEOS" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Headline | "Report: Metros sign Bendle to 8-year, $130M extension" / "Southvale beats Westvale in rivalry rout, shaking Wardens' Great Plains title game hopes" / "Report: Bluebirds ink Moreland to reliever-record 5-year, $115M deal" / "Whitcombe hopes to remain Lakeshore coach: I know 'what needs to be fixed'" / "Kestrels, Tavarone agree to part ways" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Strip skor / headline (§8A r2) | Tidak ada gerak yang terlihat | Dibangun statis, tanpa gerak | Tidak — §8A r2 BELUM |

## Yang tidak bisa direplika (dan kenapa)

- PARTIAL (grup cookie #15): panel cookie gelap besar menutupi hero bawah + kolom kanan di load 2; observasi berhenti — tidak ada scroll penuh, tidak ada hover, tidak ada halaman kedua. Semua itu TERTUNDA menunggu keputusan Jo; build hanya memakai yang tertangkap di atas.
- Teks panel cookie ("We enhance and personalize your user experience with targeted advertisements…" / "Privacy Policy" / "Accept Cookies" / "Reject All" / "Your Privacy Rights") — TIDAK dibangun; banner cookie/privacy tidak pernah direplika di build; teksnya di §12 spec.
- Isi kolom "HEADLINES" di balik panel cookie — tidak terlihat, tidak dibangun.
- Scroll penuh di bawah "RELATED NEWS" / "ALL" / "ARTICLES" / "VIDEOS" — tidak teramati, tidak dibangun.
- Hover — tidak teramati, tidak dibangun.
- Halaman kedua — tidak dibuka, tidak dibangun.
- Hero blur→tajam (§8A r1, BELUM): loading, bukan gerak — build memakai placeholder foto statis, tanpa animasi blur.
- Tidak ada stand-in di build situs ini.
