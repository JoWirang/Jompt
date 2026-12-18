# Laporan Beda — GridRunner 19 (gabungan No. 853)

Perbandingan antara situs asli (laporan inspeksi batch 131) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "GridRunner 19" kiri; pill nav "Library", "Display", "Reading time", "FAQ", "GET GridRunner 19" kanan | Dibangun apa adanya; "GET GridRunner 19" sebagai tombol tanpa tautan toko | Tidak — §11 |
| 2 | Homepage | Hero | "Meet GridRunner 19, a calmer screen for reading."; mock-up ponsel "The Picture of Dorian Gray" / "Oscar Wilde" / "1%" | Dibangun apa adanya; mock-up ponsel sebagai placeholder berlabel | Tidak — §11 |
| 3 | Homepage | "Turn phone time into reading time." | Paragraf intro terpotong gambar ponsel ("...two to three hours a") | Dibangun apa adanya, terpotong, JANGAN dilengkapi | Tidak — §11 |
| 4 | Homepage | Library | "Everything you read is here." + "Add anything" / "Find it fast" / "Keep track" + daftar library verbatim | Dibangun apa adanya, incl. "The Uncensored Picture of Do…" (terpotong apa adanya) | Tidak — §11 |
| 5 | Homepage | "Paper, Dusk, and Ink." | Kontrol "Light 62%", "Contrast 0%", "Warmth 38%", "Grain 25%", "Paper", "Dusk", "Ink" + kutipan The Republic / Plato | Dibangun apa adanya | Tidak |
| 6 | Homepage | "Set your font." | 6 nama font + contoh teks Siddhartha | Dibangun apa adanya | Tidak |
| 7 | Homepage | "As much page as you like." | "Full page", "80%", "60%", "40%", "Henry David Thoreau, Walden" | Dibangun apa adanya | Tidak |
| 8 | Homepage | "Ready for iPhone Duo." | "Folded", "Open", "Ernest Hemingway, The Sun Also Rises" | Dibangun apa adanya; mock-up sebagai placeholder berlabel | Tidak — §11 |
| 9 | Homepage | Reading time | "Thu Today 1h 12m", "Fri —", "Sat —", "Sun —" | Dibangun apa adanya | Tidak |
| 10 | Homepage | "Nothing between you and the page." | "No account", "Nothing tracked", "Read offline", "iCloud sync" + penjelasan | Dibangun apa adanya | Tidak |
| 11 | Homepage | Format dan perangkat | "EPUB", "MOBI", "AZW3", "FB2", "PDF", "TXT", "Web articles", "X posts and threads", "Designed for iPhone and iPhone Duo", "Now on Google Play for Android" | Dibangun apa adanya | Tidak |
| 12 | Homepage | FAQ | "Good to know."; hanya jawaban pertanyaan pertama yang tertangkap | Dibangun: pertanyaan pertama terbuka dengan jawaban; 4 pertanyaan lain tertutup tanpa jawaban | Tidak — §11 |
| 13 | Homepage | Hover Library / GET GridRunner 19 | Tidak ada perubahan terlihat | Hover tanpa gerak dibangun | Tidak — §8A r2 BELUM |
| 14 | Homepage | Scroll-reveal section | Muncul saat scroll, tanpa gerak kontinu terukur | Dibangun statis | Tidak — §8A r1 BELUM |
| 15 | /privacy | Halaman Privacy | Terbaca penuh: "GridRunner 19 collects nothing.", "gridrunner19.example uses no cookies and no analytics.", "Updated November 11, 2026.", dst. | Dibangun sebagai view kedua dengan teks lengkap | Tidak |
| 16 | Homepage | Footer | "Made for reading.", "GridRunner 19 · Generic Applications, a division of Geoform LLC © 2026", "Privacy" | Dibangun apa adanya; "Privacy" membuka view Privacy | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Mock-up ponsel hitam/pending (§11): beberapa mock-up tetap hitam/pending saat capture — dibangun sebagai placeholder berlabel, JANGAN karang isi layar.
- Paragraf intro terpotong (§11): "…the time we spend scrolling two to three hours a" — dibangun apa adanya, JANGAN dilengkapi.
- Jawaban FAQ (§11): hanya jawaban pertanyaan pertama yang tertangkap — 4 pertanyaan lain dibangun tanpa jawaban, JANGAN karang.
- Daftar library (§11): "The Uncensored Picture of Do…" dan "The Sun Also Rises" terpotong apa adanya — dibangun apa adanya.
- "GET GridRunner 19" (§11): CTA tanpa link toko yang tertangkap — dibangun sebagai tombol tanpa tautan toko.
- FAQ pertama sudah terbuka (§8A r3, BELUM): dibangun terbuka; tanpa gerak. Tidak ada durasi buka/tutup FAQ di CSS terminal ('tidak tercatat').
- Scroll-reveal (§8A r1, BELUM): dibangun statis. Nilai terminal `drift` 90 detik (latar cahaya `.light`) dan `.intro .shade` 1,6 detik hanya di section INSPEKSI TERMINAL pada prompt (terminal-only); latar daun tampak statis di observasi.
- Hover (§8A r2, BELUM): tidak ada perubahan terlihat — build dengan hover tanpa gerak; tidak ada transisi hover terukur di terminal.
- Tidak ada stand-in durasi di situs ini.
- Tidak ada modal cookie di situs ini; halaman Privacy menyatakan situs tidak memakai cookie.
