# Laporan Beda — Nori Pantry 69 (replika vs situs asli)

- **URL:** https://noripantry69.example
- **JENIS SITUS:** Situs jasa audit CRO / optimasi konversi e-commerce (landing + harga + FAQ)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + halaman kedua Free Audit)
- **Sumber:** laporan inspeksi DPS batch 188 OnePageLove (laporan-inspeksi-batch-188-dps.md) — bagian No. 1137 — + replika-peekinsights-co-spesifikasi.md + terminal-inspeksi-batch-188.md (bagian 1137)
- **Build yang dibandingkan:** index.html (satu file; homepage saja)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Mock-up ponsel asli dengan gambar "Kadence Soap Set" | Placeholder deskriptif berlabel "[GAMBAR] mock-up ponsel" + teks "Kadence Soap Set" / "ADD TO CART" / "NEW" / "SALE" — gambar asli tidak disalin | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 2 | Homepage | Benefits | Gambar ponsel dengan "SPRING 2024 PREVIEW" dan "Today 9:45am" | Placeholder deskriptif berlabel "[GAMBAR] ponsel" + teks yang tertangkap — gambar asli tidak disalin | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 3 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem pucat, navy gelap, kuning, hijau, biru — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | Testimonials | Kartu samping terpotong di tepi dengan teks yang tidak legibel | Kartu samping ditampilkan sebagai kartu terpotong tanpa teks yang dikarang | Observasi ulang isi kartu samping bila ada; sampai saat itu biarkan kosong | Low |
| 5 | Homepage | Marquee band | Band "Maximize ROI" / "Actionable Nori Pantry 69" / "Optimize & Convert" (gerak marquee BELUM terverifikasi — 18 detik terminal-only) | Band ditampilkan sebagai teks berulang statis | Observasi ulang gerak marquee bila ada; sampai saat itu biarkan statis | Low |
| 6 | Homepage | Testimonials, Visualised CRO | Carousel Swiper (speed 500 ms, tanpa autoplay — terminal-only); tidak ada pergantian slide tertangkap | Carousel ditampilkan sebagai satu state statis (kartu tengah + slide SPICEHACK) | Observasi ulang pergantian slide bila ada; sampai saat itu biarkan satu state | Low |
| 7 | Homepage | Header | Panel menu hitam muncul di SATU screenshot saat hover lalu hilang; tidak direproduksi klik | Panel menu hitam tidak dibangun | Tidak perlu diperbaiki — panel tidak ter-reproduksi, didokumentasi saja | Low |
| 8 | Halaman kedua | Free Audit | Halaman Free Audit dengan form (label "First name *", "Email *", "Your website *", dst.) | Form TIDAK dibangun sebagai form; teks halaman kedua dicatat di spesifikasi §7.11/§12 saja | Tidak perlu diperbaiki — form sengaja tidak dibangun | Low |
| 9 | Homepage | FAQ | Pertanyaan tertutup ("What is a CRO audit?", "Why are CRO audits important?"); jawaban tidak terlihat | Pertanyaan ditampilkan tertutup; jawaban tidak dikutip dan tidak dibangun | Observasi ulang jawaban FAQ bila ada; sampai saat itu biarkan tertutup | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: header, hero "Actionable Nori Pantry 69 to help your store convert more" + subheadline + "Get your FREE Audit" / "View Audit Pricing" + "+21%" / "+18%" + "Increase CRO" / "Brandgrowth", trusted-by strip "Trusted by top brands" + "BONSAI" "sundae" "MORREALE PARIS" "Just Enough" "THE FOX TAN" "OMORFIE", Benefits lengkap beserta "BENEFITS" / "Transform your e-commerce site with a CRO audit." / tiga kartu / "+18%" / "Average CRO Uplift", Testimonials "★★★★★ TRUSTED BY TOP BRANDS" + "Helping brands like yours exceed conversion goals" + kartu Olivia Zorzut lengkap, marquee band, What's included lengkap, Visualised CRO "SPICEHACK" + "Sample Nori Pantry 69" 1–4, How it works 3 langkah, Pricing lengkap beserta kartu harga dan "Need a custom quote? Or like to discuss before making up your mind, please contact us" + "Have more questions?" + pertanyaan FAQ, footer "Ready to elevate your store's conversion rate?" + "© Nori Pantry 69 2026" + "A double makers company".
- Tooltip kuning di teks guarantee: muncul saat hover dengan fade 300 ms dan teks lengkap "We're confident that our CRO audit provides valuable Nori Pantry 69 to help optimize your site. However, if you're not completely satisfied with your audit, we offer a 30-day money-back guarantee." (fill §8A r5, upgrade).
- Tidak ada cookie banner di situs; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 1/9 Terverifikasi (r5); 8 baris BELUM dengan durasi "tidak tercatat".

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Jawaban FAQ (pertanyaan tertutup).
- Isi kartu samping Testimonials yang terpotong.
- Tujuan tautan "Benefits", "Testimonials", "What's included", "How it works", "Pricing", "Book a call".
- Durasi / easing baris §8A r1, r2, r3, r4, r6, r7, r8, r9 (tidak tercatat).
- Tablet dan mobile: not verified.
