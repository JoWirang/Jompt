# Laporan Beda — Alder Finance (gabungan No. 1061)

Perbandingan antara situs asli (laporan inspeksi batch 173) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Ticker atas | "IBC JOINS LFDT Engineer the future of finance Read the announcement → ■ IBC JOINS LFDT Engineer the future of finance Read the announcement → ■ IBC JOINS LFDT Engineer the future of finance Rea" (terpotong di tepi kanan); teks bergerak menyamping (§8A r2 Terverifikasi) | Dibangun apa adanya; ticker berjalan 28 detik/putaran, linear infinite, jeda saat hover (§8A r2, fill terminal) | Tidak — §8A r2 Terverifikasi, fill diterapkan |
| 2 | Homepage | Header | "CØSMOS", "Solutions", "Technology", "Resources", "About", "Partners", "Request a demo" | Dibangun apa adanya | Tidak |
| 3 | Homepage | Dropdown "Solutions" | Menu muncul saat hover: "Solutions", "Tokenization Core", "Enterprise Interoperability" (§8A r4 BELUM — instant swap) | Dibangun apa adanya; menu muncul instan saat hover, tanpa slide/fade | Tidak — §8A r4 BELUM |
| 4 | Homepage | Headline kampanye | "Engineer the future of finance" — screenshot pertama load pertama sebagian tertutup kotak-kotak hitam, screenshot kedua dalam load yang sama menampilkan headline penuh (§8A r1 Terverifikasi) | Dibangun dengan kotak-kotak hitam yang tersingkap dalam 0,8 detik saat load (stand-in §11; §8A r1 tetap "tidak tercatat") | Tidak — §8A r1 Terverifikasi, stand-in 0,8 detik |
| 5 | Homepage | Hero | "Digital asset infrastructure for banks" / paragraf pengantar / "Request a demo" / "200+ chains $100bn of assets secured Millions of accounts 10+ years of resilience" | Dibangun apa adanya; tombol "Request a demo" statis saat hover (§8A r5 BELUM) | Tidak — §8A r5 BELUM |
| 6 | Homepage | Globe | Label-label "FIGURE", "progmat", "TOKI", "fetch.ai", "ripple", "CB W3B" berpindah posisi antar screenshot satu load (§8A r3 Terverifikasi) | Dibangun sebagai globe bertitik dengan label-label yang berputar, satu putaran 30 detik (stand-in §11; §8A r3 tetap "tidak tercatat") | Tidak — §8A r3 Terverifikasi, stand-in 30 detik/putaran |
| 7 | Homepage | Tokenization Core | "Modernize your bank, without breaking it" / "Tokenization Core" / paragraf dan tiga poin / "Explore Tokenization Core ↗" / "Enterprise Interoperability (IBC)" (sebagian terlihat); panel foto biru terang | Dibangun apa adanya; panel foto sebagai placeholder berlabel [GAMBAR ...]; "Enterprise Interoperability (IBC)" dikutip apa adanya | Tidak |
| 8 | Homepage | Kisah institusi | "Global institutions choose Alder Finance for tokenization" / "1 / 4" / Swift / Figure / Progmat / kartu keempat (heading/logo tidak terbaca jelas) | Dibangun apa adanya sebagai kartu-kartu putih; kartu keempat hanya berisi teks isinya, tanpa heading yang dilengkapkan | Tidak |
| 9 | Homepage | Manfaat | "Your benefits from working with Alder Finance" / "Fee revenue growth" / "Launch new and better products, including automated cash sweeps, intraday lending, 24/7 liquidity ma" (terpotong) / "See what the world's most advanced and interoperable banking core can do for you." / "Request a demo" / "Bank modernization" / "Safe instant payments" / "Business process automation" | Dibangun apa adanya, termasuk fragmen "24/7 liquidity ma" yang terpotong | Tidak |
| 10 | Homepage | Berita | "Latest news and blog posts" + tiga artikel dengan kutipan terpotong ("Fintech Int", "cross-border payme", "what a dig") | Dibangun apa adanya, termasuk fragmen-fragmen terpotong | Tidak |
| 11 | Homepage | Footer | Kolom cosmos-labs, interchain, sosial/dukungan, newsletter "Sign up for our newsletter" / "Email" / "Subscribe" / "Submit", kolom tautan, "hello@alderfinance.example", "hello@alderfinance.example", "Alder Finance is a registered trademark of the" (terpotong) | Dibangun apa adanya, termasuk fragmen-fragmen terpotong | Tidak |
| 12 | Homepage | Panel kampanye load 1 | Panel besar menutupi hero di load 1, "Close or Scroll down" di kanan bawah | TIDAK dibangun sebagai overlay; hero dibangun dalam keadaan penuh terlihat (lihat §11 spec) | Tidak — keputusan drafting |
| 13 | Tokenization Core | Halaman kedua | "Tokenized Deposits" / "Grow deposits, grow the bottom line." / "Explore the Suite" / "Grow deposits by offering tokenized products and services to your clients." / "The Alder Finance Tokenization Suite" / "Tokenized Deposits" / "Tokenization Platform"; dua gambar masih loading saat diambil | Dibangun sebagai view terpisah di file yang sama; gambar sebagai placeholder berlabel [GAMBAR ...] | Tidak |
| 14 | Homepage | Scroll reveal | Heading dan kartu section (§8A r6 BELUM) | Dibangun statis, tanpa reveal saat scroll | Tidak — §8A r6 BELUM |

## Yang tidak bisa direplika (dan kenapa)

- Foto dan panel foto asli (panel biru terang Tokenization Core, foto-foto artikel dan halaman kedua) — dibangun sebagai placeholder berlabel [GAMBAR ...].
- Panel kampanye load 1 — TIDAK dibangun sebagai overlay; teks "Close or Scroll down" hanya di §11 spec/prompt. Hero dibangun penuh terlihat seperti pada load berikutnya dan reload final.
- Tidak ada teks cookie yang terlihat — tidak ada banner/panel cookie yang dibangun.
- Ticker (§8A r2, Terverifikasi): fill terminal diterapkan — 28 detik/putaran, linear infinite, translate 0→−50%, jeda saat hover.
- Wipe headline (§8A r1, Terverifikasi): durasi tidak terpetakan dari CSS (gerakan JS-driven); build memakai stand-in 0,8 detik (§11 spec+prompt). §8A r1 tetap "tidak tercatat".
- Globe (§8A r3, Terverifikasi): gerakan label tidak terpetakan dari CSS (JS/canvas-driven, globe client-rendered); build memakai stand-in rotasi 30 detik/putaran (§11 spec+prompt). §8A r3 tetap "tidak tercatat".
- Dropdown "Solutions" (§8A r4, BELUM): menu muncul tanpa slide/fade — build memakai instant swap, tanpa animasi buka.
- Tombol "Request a demo" (§8A r5, BELUM): tanpa perubahan terlihat saat hover — build statis.
- Scroll reveal (§8A r6, BELUM): kemunculan saat scroll tidak terisolasi — build statis.
- Heading/logo kartu keempat kisah institusi tidak terbaca jelas di screenshot — tidak dilengkapi, hanya teks isinya yang dibangun.
