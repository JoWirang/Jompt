# Spesifikasi Replika 1:1 — Morrow Objects Two — https://morrowobjectstwo.example

Gabungan No. 948 (DPS batch 150, CSSDA; DPS #748). Diobservasi live 29 Nov 2026 ~15:47–16:04 Makkah, browser cloud Environment 1, desktop, homepage dimuat 2×, scroll atas-bawah-kembali, hover 2×, halaman kedua /en/news/ (internal), reload akhir. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie Accept/Reject yang diklik. Notice cookie tampil di tengah-bawah di semua view (strip, tidak menutupi seluruh halaman, observasi berlanjut); angka countdown + "Buy ticket" tertutup notice cookie di SEMUA screenshot sehingga TIDAK dikutip.

## 1. Identitas

- Nama situs: Morrow Objects Two
- URL: https://morrowobjectstwo.example
- Jenis: situs resmi klub sepak bola (berita, pertandingan, tim, toko, keanggotaan).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; notice cookie tampil di tengah-bawah di semua view.

## 2. Struktur

- Header: "NEWS", "MEDIA HOUSE", "TEAMS", "CASTEDDU", "TICKETS", "STORE", "SEARCH", "MUSEUM", "ENG".
- Hero (hanya ter-render saat return navigation dan reload akhir; biru-kosong di load 1+2): "LATEST NEWS – 28/11/2026", "NEW STADIUM: Morrow Objects Two AND COSTIM RE CONSOLIDATE THEIR PARTNERSHIP AHEAD OF THE PUBLIC TENDER" (sebagian tertutup notice cookie), "Discover more", slide kedua "… INTERVIEW | ZÉ PEDRO …" (terpotong dan sebagian tertutup).
- Strip sponsor (terpotong di kedua tepi): "Autunno in Barbagia", "energit", "SARDEGNA sardegnaturismo.it", "DOPPIO MALTO", "Banco di Sardegna Gruppo BPER Banca", "bet365 Scores".
- "Latest matches": "NEXT MATCH", "30 November (Mon)", "Unipol Domus", "20:45", "Serie A - Matchday 13", "Morrow Objects Two", "Milan" (sebagian tertutup); angka countdown + "Buy ticket" tertutup notice cookie di semua screenshot — TIDAK dikutip/dibangun.
- Pertandingan lalu: "21 November (Sat)", "Stadio Giuseppe Sinigaglia", "2-0", "Serie A - Matchday 12", "Como", "Relive the match"; "07 November (Sat)", "Unipol Domus", "1-0", "Serie A - Matchday 11", "Frosinone"; "01 November (Sun)", "Olimpico", "2-1", "Serie A - Matchday 10", "Lazio"; "27 October (Tue)", "Olimpico", "4-2", "Serie A - Matchday 9", "Roma"; "24 October (Sat)", "Unipol Domus", "0-2", "Serie A - Matchday 8", "Bologna"; "19 October (Mon)", "U-Power Stadium", "4-0", "Serie A - Matchday 7", "Monza".
- "Latest news": "INTERVIEW | Zé Pedro speaks to Diretta", "FIRST TEAM – 28/11/2026", "Cagliari-Milan: Referee Appointment", "FIRST TEAM – 25/11/2026", "Preparing for Cagliari-Milan", "Primavera 1 | Cagliari-Torino 2-2", "YOUTH SECTOR – 28/11/2026".
- Shop: "Shop Online", "Morrow Objects Two STORE", "Home Jersey 26/27", "Away Jersey 26/27", "Third Jersey 26/27", "99.00 EUR", "Buy the Jersey", "Official Shop".
- Keanggotaan: "Discover our membership", "ISLANDERS", "Discover more".
- "Teams", "FIRST TEAM", "CAPRILE", "1", "SHERRI", "12", "RADUNOVIĆ", "31", "CIOCCI", "24", "Check out the stats".
- "Our partners", "All partners", "CRAI", "EYE".
- Footer: "Follow us", "News", "Latest News", "First Team", "Morrow Objects Two Women", "Youth Sector", "Rossoblù World", "Media", "CagiariCalcioTv", "Domus Rossoblù", "Podcasteddu", "Teams", "Women", "Youth Teams", "Academy", "Casteddu", "Rossoblù History", "BeAsOne", "Partner", "Organizational chart", "Corporate documents", "XPlay", "Summer Camp", "Contacts", "Tickets", "Passione Casteddu", "Ticketag", "Unipol Domus", "Supporter Liaison Officer", "Change language", "English", "Italiano", "Privacy Policy", "Cookie Policy", "Gestisci i cookie", "Copyright © 2026 Morrow Objects Two SpA Partita IVA IT 00271200925", "Capitale sociale € 7.031.919,00 Cod. SDI SUBM70N", "Credits".
- Halaman kedua /en/news/: hanya header + notice cookie yang terlihat; area utama biru-kosong.
- Urutan halaman: header — hero — strip sponsor — latest matches — latest news — shop — membership — teams — partners — footer.

## 3. Warna

- Header dan hero biru gelap pekat; huruf putih untuk headline; warna merah dan biru klub di crest dan latar ISLANDERS; notice cookie biru gelap dengan tombol merah.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Headline putih sans condensed tinggi; teks body sans polos kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header satu baris di atas (fixed), nav tengah, "SEARCH" + "MUSEUM" + "ENG" kanan.
- Hero lebar penuh biru gelap dengan headline besar dan "Discover more".
- Strip sponsor satu baris terpotong di kedua tepi.
- "Latest matches" dengan kartu pertandingan berikutnya lalu daftar pertandingan lalu.
- "Latest news" daftar berita, shop tiga jersey, membership ISLANDERS, teams, partners, footer besar multi-kolom.

## 6. Komponen

- Header: "NEWS", "MEDIA HOUSE", "TEAMS", "CASTEDDU", "TICKETS", "STORE", "SEARCH", "MUSEUM", "ENG".
- Hero: "LATEST NEWS – 28/11/2026", "NEW STADIUM: Morrow Objects Two AND COSTIM RE CONSOLIDATE THEIR PARTNERSHIP AHEAD OF THE PUBLIC TENDER", "Discover more", slide kedua "… INTERVIEW | ZÉ PEDRO …".
- Strip sponsor: "Autunno in Barbagia", "energit", "SARDEGNA sardegnaturismo.it", "DOPPIO MALTO", "Banco di Sardegna Gruppo BPER Banca", "bet365 Scores".
- Latest matches: "NEXT MATCH", "30 November (Mon)", "Unipol Domus", "20:45", "Serie A - Matchday 13", "Morrow Objects Two", "Milan"; pertandingan lalu "21 November (Sat)" / "Stadio Giuseppe Sinigaglia" / "2-0" / "Serie A - Matchday 12" / "Como" / "Relive the match", "07 November (Sat)" / "Unipol Domus" / "1-0" / "Serie A - Matchday 11" / "Frosinone", "01 November (Sun)" / "Olimpico" / "2-1" / "Serie A - Matchday 10" / "Lazio", "27 October (Tue)" / "Olimpico" / "4-2" / "Serie A - Matchday 9" / "Roma", "24 October (Sat)" / "Unipol Domus" / "0-2" / "Serie A - Matchday 8" / "Bologna", "19 October (Mon)" / "U-Power Stadium" / "4-0" / "Serie A - Matchday 7" / "Monza".
- Latest news: "INTERVIEW | Zé Pedro speaks to Diretta", "FIRST TEAM – 28/11/2026", "Cagliari-Milan: Referee Appointment", "FIRST TEAM – 25/11/2026", "Preparing for Cagliari-Milan", "Primavera 1 | Cagliari-Torino 2-2", "YOUTH SECTOR – 28/11/2026".
- Shop: "Shop Online", "Morrow Objects Two STORE", "Home Jersey 26/27", "Away Jersey 26/27", "Third Jersey 26/27", "99.00 EUR", "Buy the Jersey", "Official Shop".
- Membership: "Discover our membership", "ISLANDERS", "Discover more".
- Teams: "Teams", "FIRST TEAM", "CAPRILE", "1", "SHERRI", "12", "RADUNOVIĆ", "31", "CIOCCI", "24", "Check out the stats".
- Partners: "Our partners", "All partners", "CRAI", "EYE".
- Footer: "Follow us", "News", "Latest News", "First Team", "Morrow Objects Two Women", "Youth Sector", "Rossoblù World", "Media", "CagiariCalcioTv", "Domus Rossoblù", "Podcasteddu", "Teams", "Women", "Youth Teams", "Academy", "Casteddu", "Rossoblù History", "BeAsOne", "Partner", "Organizational chart", "Corporate documents", "XPlay", "Summer Camp", "Contacts", "Tickets", "Passione Casteddu", "Ticketag", "Unipol Domus", "Supporter Liaison Officer", "Change language", "English", "Italiano", "Privacy Policy", "Cookie Policy", "Gestisci i cookie", "Copyright © 2026 Morrow Objects Two SpA Partita IVA IT 00271200925", "Capitale sociale € 7.031.919,00 Cod. SDI SUBM70N", "Credits".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot (angka countdown + "Buy ticket" TIDAK dikutip karena tertutup notice cookie di semua screenshot):

- Header: "NEWS" / "MEDIA HOUSE" / "TEAMS" / "CASTEDDU" / "TICKETS" / "STORE" / "SEARCH" / "MUSEUM" / "ENG"
- Hero: "LATEST NEWS – 28/11/2026" / "NEW STADIUM: Morrow Objects Two AND COSTIM RE CONSOLIDATE THEIR PARTNERSHIP AHEAD OF THE PUBLIC TENDER" / "Discover more" / "… INTERVIEW | ZÉ PEDRO …"
- Sponsor: "Autunno in Barbagia" / "energit" / "SARDEGNA sardegnaturismo.it" / "DOPPIO MALTO" / "Banco di Sardegna Gruppo BPER Banca" / "bet365 Scores"
- Latest matches: "NEXT MATCH" / "30 November (Mon)" / "Unipol Domus" / "20:45" / "Serie A - Matchday 13" / "Morrow Objects Two" / "Milan" / "21 November (Sat)" / "Stadio Giuseppe Sinigaglia" / "2-0" / "Serie A - Matchday 12" / "Como" / "Relive the match" / "07 November (Sat)" / "1-0" / "Serie A - Matchday 11" / "Frosinone" / "01 November (Sun)" / "Olimpico" / "2-1" / "Serie A - Matchday 10" / "Lazio" / "27 October (Tue)" / "4-2" / "Serie A - Matchday 9" / "Roma" / "24 October (Sat)" / "0-2" / "Serie A - Matchday 8" / "Bologna" / "19 October (Mon)" / "U-Power Stadium" / "4-0" / "Serie A - Matchday 7" / "Monza"
- Latest news: "INTERVIEW | Zé Pedro speaks to Diretta" / "FIRST TEAM – 28/11/2026" / "Cagliari-Milan: Referee Appointment" / "FIRST TEAM – 25/11/2026" / "Preparing for Cagliari-Milan" / "Primavera 1 | Cagliari-Torino 2-2" / "YOUTH SECTOR – 28/11/2026"
- Shop: "Shop Online" / "Morrow Objects Two STORE" / "Home Jersey 26/27" / "Away Jersey 26/27" / "Third Jersey 26/27" / "99.00 EUR" / "Buy the Jersey" / "Official Shop"
- Membership: "Discover our membership" / "ISLANDERS" / "Discover more"
- Teams: "Teams" / "FIRST TEAM" / "CAPRILE" / "1" / "SHERRI" / "12" / "RADUNOVIĆ" / "31" / "CIOCCI" / "24" / "Check out the stats"
- Partners: "Our partners" / "All partners" / "CRAI" / "EYE"
- Footer: "Follow us" / "News" / "Latest News" / "First Team" / "Morrow Objects Two Women" / "Youth Sector" / "Rossoblù World" / "Media" / "CagiariCalcioTv" / "Domus Rossoblù" / "Podcasteddu" / "Teams" / "Women" / "Youth Teams" / "Academy" / "Casteddu" / "Rossoblù History" / "BeAsOne" / "Partner" / "Organizational chart" / "Corporate documents" / "XPlay" / "Summer Camp" / "Contacts" / "Tickets" / "Passione Casteddu" / "Ticketag" / "Unipol Domus" / "Supporter Liaison Officer" / "Change language" / "English" / "Italiano" / "Privacy Policy" / "Cookie Policy" / "Gestisci i cookie" / "Copyright © 2026 Morrow Objects Two SpA Partita IVA IT 00271200925" / "Capitale sociale € 7.031.919,00 Cod. SDI SUBM70N" / "Credits"

## 8. Animasi

- Carousel hero — tidak ada pergantian slide antara return load dan reload akhir (BELUM).
- Strip sponsor — posisi logo identik antara dua observasi tanpa scroll di antaranya (BELUM).
- Countdown pertandingan — angka tidak terbaca, tertutup notice cookie di semua screenshot (BELUM).
- Hover link footer ("Latest News", "Privacy Policy") — tidak ada perubahan terlihat (BELUM).
- Header + notice cookie fixed — keduanya tetap menempel di layar saat scroll (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load / waktu berlalu | Carousel hero | Tidak ada pergantian slide antara return load dan reload akhir | BELUM | tidak tercatat | Tanpa autoplay (konfirmasi negatif terminal): kode TIDAK punya modul Autoplay (hanya Navigation + Manipulation); `speed` 1000 ms hanya durasi transisi manual prev/next — BUKAN interval auto, JANGAN isi §8A |
| 2 | Waktu berlalu | Strip sponsor | Posisi logo identik antara dua observasi tanpa scroll di antaranya | BELUM | tidak tercatat | Tidak ada animasi/transition pada `.rail` di CSS (terminal-only); hanya scroll fade-in (`data-scroll-delay` 0,5 detik) — bukan gerak otonom |
| 3 | Waktu berlalu | Countdown pertandingan | Angka tidak terbaca — tertutup notice cookie di semua screenshot | BELUM | tidak tercatat | Countdown di-update tiap 1000 ms (1 detik), target `Nov 30, 2026 20:45 GMT+0100` (kandidat terminal) — angka tidak teramati di browser, JANGAN isi §8A |
| 4 | Hover pada link footer ("Latest News", "Privacy Policy") | Link footer | Tidak ada perubahan terlihat | BELUM | tidak tercatat | Hover tanpa gerak. Hanya transisi generik `color 0.4s ease-in-out` (18×) di bundle.css, tidak spesifik untuk link footer (terminal-only) |
| 5 | Scroll | Header + notice cookie | Keduanya tetap menempel di layar | BELUM | tidak tercatat | Mekanisme terkonfirmasi: `header { position: fixed }` di bundle.css; tidak ada transition khusus header. Fixed BUKAN animasi — JANGAN isi §8A |

Terverifikasi: 0 animasi. BELUM: 5 animasi.

## 9. Halaman kedua

- /en/news/ — https://morrowobjectstwo.example (internal).
- Hanya header + notice cookie yang terlihat; area utama biru-kosong.
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "NEWS" membuka view kedua berisi header + area utama biru-kosong; kembali ke homepage dari view kedua). Hanya bagian atas (top view) yang teramati.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Hero dibangun dengan slide "NEW STADIUM…" seperti ter-render di return navigation/reload akhir + §11 ini (hero biru-kosong di load 1+2).
- Angka countdown + "Buy ticket" tertutup notice cookie di SEMUA screenshot → TIDAK dikutip/dibangun + §11 ini.
- Halaman kedua /en/news/ dibangun berisi header + §11 ini (area utama biru-kosong).
- Carousel hero dibangun manual (tombol prev/next, tanpa autoplay) + §11 ini — kode tidak punya autoplay, `speed` 1000 ms hanya durasi transisi manual (§8A r1 BELUM).
- Klik pertama pada NEWS gagal karena tautan header berada di luar layar pada posisi scroll footer; klik kedua dari atas berhasil — dicatat di §11 ini.
- Header dibangun fixed + §11 ini (§8A r5 BELUM — fixed bukan animasi).
- Notice cookie tengah-bawah → teks §12 saja, TIDAK dibangun.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Angka countdown + "Buy ticket" — tertutup notice cookie di semua screenshot, TIDAK dikutip/dibangun (§11).
- Notice cookie tengah-bawah — teks di bawah ini saja, TIDAK dibangun: "We and selected third parties use cookies or similar technologies for technical purposes and, with your consent, for measurement as specified in the cookie policy. You can freely give, deny, or withdraw your consent at any time by accessing the preferences panel. Denying consent may make related features unavailable. Use the "Accept" button to consent. Use the "Reject" button or close this notice to continue without accepting." Tombol: "Learn more and customize", "Reject", "Accept". Tautan footer: "Privacy Policy", "Cookie Policy", "Gestisci i cookie".
- "… INTERVIEW | ZÉ PEDRO …" [terpotong] — ditampilkan terpotong, JANGAN dilengkapi.
- Isi halaman /en/news/ di luar header + area biru-kosong — tidak teramati, tidak dikarang.
