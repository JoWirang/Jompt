# Laporan Beda — Chronicle Nine Collective (gabungan No. 925)

Perbandingan antara situs asli (laporan inspeksi batch 145) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Kursor mouse-follow | Label serif "View" menempel tepat di kursor di atas tile Fractal Design + Haga Hjärta Linné; disc kecil abu/hitam di posisi kursor di capture lain | Mouse-follow JS ASLI: label "View" di atas tile (transisi transform 0,75 detik) + disc lerp (transform 0,5 detik / opacity 0,35 detik, scale 3×/4,5×) | Tidak — §8A r1 Terverifikasi, durasi terisi dari terminal |
| 2 | Homepage | Bar hitam atas | Lebar berbeda antar load (sekitar 730px / 1320px / 1000px) | TIDAK dibangun — nanobar progres loading, dijelaskan di §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Marquee "Get in touch" | Terpotong dua tepi, satu capture | Dibangun teks teramati (terpotong, statis) + §11; nilai terminal 45 detik desktop DITOLAK sebagai fill oleh parent | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hero fade | Teks serif abu-abu muda mungkin mid-fade, tanpa mid-transition tertangkap | Dibangun teks opacity penuh (state akhir); nilai terminal 2,5 detik + delay 0,4 detik DITOLAK sebagai fill oleh parent | Tidak — §8A r4 BELUM |
| 5 | Homepage | Header sticky | Tetap menempel di atas | Header dibangun sticky | Tidak — §8A r5 BELUM |
| 6 | Homepage | Crop tile berubah | Crop gambar tile berubah saat scroll | Tile dibangun apa adanya; loopSlider 1 detik di kode dicatat di §11 (tidak bisa dibedakan dari scroll) | Tidak — §8A r6 BELUM |
| 7 | Homepage | Badge smiley | Rotasi tidak dibandingkan antar capture | Dibangun statis (SVG tanpa rotasi) + §11 | Tidak — §8A r7 BELUM |
| 8 | Homepage | Latar | PUTIH di semua view load 1 vs HITAM di view load 2 pada kedalaman yang sama | Dibangun PUTIH (state load 1, mayoritas) + §11 mencatat keduanya | Tidak |
| 9 | Homepage | Hero | "This is Chronicle Nine Collective. We design and develop brand systems and digital experiences.", "FEATURED WORK" + panah, badge "MADE BY Chronicle Nine Collective • COM…" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Daftar kerja | 19 item; 9 tile placeholder abu-abu di load 1 (Logotypes & Symbols, The Ascent, Playground, FleetDeck, Fast Travel Games, Neuron Collective, The Pre-Ritual Era, MarketHype, Entreprenörsgatan); logo FlexiGrid termuat di load 2 | Dibangun apa adanya; 9 tile sebagai placeholder abu-abu + §11 | Tidak |
| 11 | Homepage | Tile gambar | Situs Fractal Design, "LOOK CLOSER", interior Haga Hjärta Linné, "HAZELIGHT" / "JOIN US", "Coffee Stain", "Our new SFX PSU will never fight back", "Really Interactive", "Sweet Spot by Marv", "WRAITH THE OBLIVION / AFTERLIFE" | Dibangun sebagai placeholder tile dengan teks teramati | Tidak |
| 12 | Homepage | ABOUT Chronicle Nine Collective | "Chronicle Nine Collective is a design-driven digital agency based in Gothenburg founded in 2018 by design & developer duo Stellan Johansson and Jonathan Alpm…" (terpotong), "Through exceptional design and craftsmanship we create visual identities and rich interactive experiences that bring ideas to life and move our client's businesses forward." | Dibangun apa adanya, paragraf pertama ditampilkan terpotong; tumpukan heading dengan logo sticky hanya dicatat di §11 | Tidak |
| 13 | Homepage | Footer hitam | "LET'S WORK TOGETHER", giant "Get in touch" (terpotong dua tepi), "hello@chronicleninecollective.example", "+46 73 230 79 98", "Instagram", "Linkedin", panah back-to-top | Dibangun apa adanya | Tidak |
| 14 | Homepage | Hamburger | Tautan nav tersembunyi di balik hamburger | Dibangun hamburger; tautan nav tidak dikarang | Tidak |
| 15 | Fractal Design | Halaman kedua | Halaman hitam: "A new digital home for a leading PC hardware manufacturer", "PROJECT SCOPE Brand Identity, Design, Development", "RELEASED 2024", "fractal-design.com", "THE BRIEF" ("Fractal Design is a Swedish company that designs PC cases, power supplies, fans, and other computer hardwa…", terpotong); headline nyaris tidak terlihat | Dibangun sebagai view kedua di file yang sama (top view, halaman hitam) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Bar hitam atas (§8A r2, BELUM): nanobar progres loading — lebar = progres load, berbeda tiap load; JANGAN dibangun (§11).
- Kontradiksi latar putih vs hitam (§11): dibangun PUTIH (state load 1, mayoritas); hitam load 2 dicatat di §11.
- Marquee "Get in touch" (§8A r3, BELUM): 45 detik desktop TERPETAKAN di terminal — DITOLAK sebagai fill oleh parent; build memakai teks teramati (terpotong, statis) + §11.
- Hero fade (§8A r4, BELUM): 2,5 detik + delay 0,4 detik TERPETAKAN di terminal — DITOLAK sebagai fill oleh parent; build memakai teks opacity penuh (state akhir).
- Loop tile (§8A r6, BELUM): loopSlider 1 detik adalah kandidat terminal — DITOLAK sebagai fill oleh parent; dari terminal tidak bisa dibedakan apakah perubahan berasal dari loop 1 detik atau dari scroll; tile dibangun apa adanya + §11.
- Badge smiley (§8A r7, BELUM): SVG statis tanpa rotasi di CSS/JS — dibangun statis + §11.
- Tautan nav tersembunyi di balik hamburger — tidak terlihat di screenshot, tidak dikarang (§12).
- Paragraf ABOUT Chronicle Nine Collective dan THE BRIEF terpotong — ditampilkan terpotong, JANGAN dilengkapi (§12).
- Tidak ada cookie modal, strip, modal, atau teks cookie di homepage maupun halaman case study.
