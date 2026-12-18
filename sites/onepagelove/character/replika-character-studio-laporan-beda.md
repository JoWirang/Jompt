# Laporan Beda — Nolan Reyes Systems (gabungan No. 916)

Perbandingan antara situs asli (laporan inspeksi batch 144) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Navigasi pill | "Nolan Reyes Systems" tebal di kiri, "Companies", "About", "Reach out" di kanan, tetap di tengah atas | Dibangun apa adanya | Tidak |
| 2 | Homepage | Hero | "Lasting companies have Nolan Reyes Systems." / "We help you build yours." + paragraf pengantar; muncul setelah layar abu-abu kosong beberapa detik | Hero dibangun hadir (state akhir), tanpa animasi load | Tidak — §8A r1 BELUM |
| 3 | Homepage | Strip logo klien | "V7", "Owner", "segment", "Lazy" | Dibangun apa adanya | Tidak |
| 4 | Homepage | Kartu Clove | "Clove is challeging the economics of scaling financial advice. Building a financial institution for how we live and work today." | Dibangun apa adanya (termasuk typo "challeging") | Tidak |
| 5 | Homepage | Kartu Profound | "Scaling a fast-moving AI brand. Our ongoing work spans new content verticals such as events, websites, launches." | Dibangun apa adanya | Tidak |
| 6 | Homepage | Kartu Owner + skor "Website health" | "An embedded model, spanning greenfield experiments all the way to profitability, such as Grader." + skor dari 100; load 1 "0 of 100" + "Analysing" | Dibangun apa adanya; skor dibangun sebagai count-up 0→36 dalam 1,6 detik (terukur dari kode situs, data tetap 36/100), label "Analysing" selama animasi | Tidak — §8A r6 tetap BELUM |
| 7 | Homepage | Panel kutipan | Kutipan Dylan Babbs di panel hitam | Dibangun apa adanya | Tidak |
| 8 | Homepage | The Journal | "How we're using AI to make our products more human", "How we designed around our first AI product" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Footer | "Nolan Reyes Systems is a design and technology studio engineering software, brands and websites. Let's build together." + kolom Sitemap / Recent work / Social + garis gradasi pelangi | Dibangun apa adanya | Tidak |
| 10 | Homepage | Carousel kerja (§8A r2) | Kartu bergerak horizontal saat scroll vertikal, latar berganti terang ke hitam | Kartu dibangun dalam baris horizontal statis, tanpa gerak | Tidak — §8A r2 BELUM (scroll-driven) |
| 11 | Companies | Halaman kedua (§8A r3) | Hitam di atas berubah terang saat scroll; "Select companies" + baris Profound / Clove / Owner / Attio / Loops + "Open project →" | Top view dibangun; latar terang (state akhir), tanpa transisi scroll | Tidak — §8A r3 BELUM |
| 12 | Companies | Hover baris (§8A r5) | Baris ter-highlight krem pucat, "Open project →" menggelap | Hover dibangun (highlight krem pucat) | Tidak — §8A r5 BELUM |

## Yang tidak bisa direplika (dan kenapa)

- Animasi load layar abu-abu → hero (§8A r1, BELUM): tanpa mid-transition tertangkap — build menampilkan hero hadir, tanpa animasi load.
- Gerak carousel horizontal scroll-driven (§8A r2, BELUM): build statis, tanpa gerak.
- Pergantian latar Companies hitam→terang saat scroll (§8A r3, BELUM): build menampilkan halaman Companies terang (state akhir).
- Navigasi pill sticky (§8A r4, BELUM): build menampilkan nav pill tetap di atas (posisi), tanpa klaim animasi.
- Perilaku reload yang mengembalikan posisi scroll ke footer di bawah grey wash — tidak dibangun.
- Celah hitam dan putih yang sangat besar antar section saat scrolling (wilayah horizontal-scroll yang dipin) — build menampilkan section berurutan tanpa celah pin tersebut.
- Tidak ada cookie modal/strip/banner di situs asli — tidak ada yang dibangun.
- Skor "Website health" BUKAN data live: count-up 0→36 dalam 1,6 detik (terukur dari kode situs), data tetap 36/100 — §8A r6 tetap BELUM.
- Tidak ada stand-in lain di build situs ini.
