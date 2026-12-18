# Laporan Beda — VantageGrid Press

- **URL:** https://vantagegridpress.example
- **JENIS SITUS:** Company profile / landing page (SaaS — lokasi untuk produksi film/TV/iklan; homepage panjang + halaman About)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat.
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://vantagegridpress.example) sebagai view utama: header (logo mark + "vantagegridpress.example" / "about" / "faqs" + jam "10:49pm" + "sign in" + tombol oranye "create account"), hero ("All your locations, together at last." + "Find, manage, and share locations." + body + tombol "Explore locations" dan "Watch demo" + foto besar), strip marquee/ticker, seksi "01 — LOCATIONS" ("Every location, all in one place." + 3 sub-blok), "02 — MAP & EXPLORE" ("See your world at a glance." + gambar peta dengan pin), "03 — COLLECTIONS" ("Share collections with your team or clients." + 3 sub-blok), "04 — COLLABORATE" ("Work together, beautifully." + 4 sub-blok), "05 — SEARCH & AI" ("Search that understands you." + badge "AI" + 3 bullet), "06 — EVERYTHING ELSE" ("And so much more." + 3 item), Pricing ("Pricing that just makes sense." + "The first plan is free for 30 days" + kartu Scout $12/mo dan Studio $29/mo dengan tag "MOST POPULAR" + "Prices in AUD, plus GST."), CTA final pita oranye ("Ready to find your next location?"), dan footer (wordmark "Vantage / Grid" + acknowledgement Traditional Custodians + link + alamat "FERN HOUSE / 15 LANTERN ST / HARBOURVALE 3999" + "© 2026 VantageGrid Press, ALL RIGHTS RESERVED").
- Build juga mereplika HALAMAN KEDUA "About" (https://vantagegridpress.example) sebagai view terpisah dalam satu file: header dengan jam "10:50pm", hero foto full-width + overlay ("We believe that thoughtfully designed software has the power to transform how we work." + body + caption "PHOTOGRAPH BY THEO BRANDT"), tim (bio Callum Ashby + Nina Lowe), baris "Collaborating with location managers and screen industry experts to transform how we work." + link "request a feature", roadmap (UPCOMING 6 item / IN PROGRESS 3 item / COMPLETED 8 item), dan footer.
- §8A spek ↔ prompt final: IDENTIK (6 Terverifikasi / 9 BELUM TERAMATI, 15 baris).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna deskriptif; font hanya serif/sans-serif/monospace generik).
- Semua durasi "tidak tercatat".

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Heading hero | Visual: "All your locations, together at last." (dua baris); teks ekstrak: "All your locations, togetheratlast." (tanpa spasi) | Bentuk visual "All your locations, together at last." di dua baris; bentuk ekstrak dicatat di spek §12 | Sesuai visual aslinya. |
| 2 | Jam header | Jam live: "10:49pm" (homepage) → "10:50pm" (About); berubah mengikuti waktu kunjungan | Teks statis per view: "10:49pm" di homepage, "10:50pm" di About; bukan jam live yang berdetak | Sesuai capture; jam live tidak direplika karena nilainya adalah waktu kunjungan. |
| 3 | Foto | Foto lokasi hangat bergaya film; foto hero About (tangan + stiker "I'D RATHER BE ON LOCATION", kaleng "RIPTIDES", roti dan lilin); gambar peta dengan pin | Panel deskriptif "[photograph: …]" / "[map image with pins]" dengan gradien abu | Tanpa aset eksternal; tidak ada foto yang dikarang. |
| 4 | Sub-blok identik seksi 01 | ADD NOTES / ADD AREAS / ADD TAGS — ketiganya "Create notes about a location and assign them to your team." | Ketiganya dipertahankan identik | Sesuai aslinya; kemungkinan copy error di halaman live, tidak "diperbaiki". |
| 5 | Sub-blok identik seksi 03 | CREATE COLLECTIONS / SHARE EXTERNALLY / DOWNLOAD — ketiganya "Share your locations with collaborators and clients." | Ketiganya dipertahankan identik | Sesuai aslinya. |
| 6 | Sub-blok seksi 04 | COMMENTS / WORK TOGETHER / PITCH-READY memakai kalimat seksi 01; DOWNLOAD mengulang kalimat FULL-RES IMAGES | Dipertahankan persis seperti spek | Sesuai aslinya. |
| 7 | Ticker | Baris scrolling "Locations for film, TV, advertising, photography & content —" berulang | Marquee CSS dengan teks yang sama berulang | Sesuai aslinya. |
| 8 | Hero heading animasi | Muncul kata demi kata saat load | Kata-kata fade in satu per satu saat load | Sesuai aslinya. |
| 9 | Tag "MOST POPULAR" | Hitam di atas putih di kartu Studio | Sama | Sesuai aslinya. |
| 10 | Semua tombol/link CTA | Efek klik BELUM TERAMATI | Semua data-dead | Sesuai aslinya. |
| 11 | Pencarian AI / filter (seksi 05) | Hanya deskripsi teks; interaksi BELUM TERAMATI | Hanya teks bullet; tidak ada input pencarian yang berfungsi | Sesuai aslinya. |
| 12 | Footer halaman About | Diasumsikan sama dengan homepage (tidak dicatat terpisah di laporan) | Footer yang sama dirender di view About | Dicatat di spek §12 sebagai asumsi yang belum terverifikasi eksplisit. |

## 3. YANG TIDAK DIREPLIKA (sengaja, sesuai spek §11–§12)

- Halaman "faqs" — hanya namanya di nav, isinya BELUM TERAMATI.
- Halaman footer (ROADMAP, TERMS, PRIVACY, MEDIA, WALKTHROUGH) — isinya BELUM TERAMATI.
- Interaksi pencarian AI / filter — BELUM TERAMATI.
- Banner cookie — tidak ada di situs asli selama observasi, jadi tidak dibuat.
