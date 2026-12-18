# Laporan Beda — Haven Supply East (replika vs situs asli)

- **URL:** https://havensupplyeast.example
- **JENIS SITUS:** Company profile / landing page agensi e-commerce (desain, build, dan optimasi toko Shopify untuk DTC brands)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + halaman kedua /case-studies-grid)
- **Sumber:** laporan inspeksi DPS batch 193 CSSDA (laporan-inspeksi-batch-193-dps.md) — bagian No. 1164 — + replika-udundi-com-spesifikasi.md + terminal-inspeksi-batch-193.md (bagian 1164)
- **Build yang dibandingkan:** index.html (satu file; homepage saja — halaman kedua /case-studies-grid tidak dibangun sebagai view)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Tiga baris miring screenshot website asli (foto produk Doughy, dll.) | Tiga baris miring berisi kotak placeholder berlabel [GAMBAR] dengan teks yang tertangkap di screenshot (§7.2 spesifikasi); bukan screenshot website asli | Ganti placeholder dengan tangkapan layar asli bila tersedia | Medium |
| 2 | Homepage | Case studies | Kartu-kartu berupa foto besar asli (Doughy, Cozy Earth, Glow Luxury, Discovery, The Blakery, Skratch Labs, Bev) | Tiap kartu memakai kotak placeholder berlabel [GAMBAR]; judul + deskripsi verbatim tetap tampil | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Case studies | Baris kartu bergeser ke kiri sekali setelah langkah hover/scroll, lalu diam | Baris kartu dibangun statis (state settled) — sesuai catatan drafting parent; gerak sekali-lalu-diam bukan animasi berdurasi | Tidak perlu diperbaiki — sesuai catatan drafting | Low |
| 4 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, ungu, pucat — bukan kode hex terukur); font memakai keluarga generik sans-serif/serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Halaman kedua | Case Studies grid | Halaman https://havensupplyeast.example dengan filter dan grid case-study ("Felt Right", "Caskata", "The Blakery", "Glow Luxury") | Tautan "View All Case Studies" dan "Case Studies" di footer tidak berfungsi di build; halaman kedua hanya didokumentasi di §7.8 spesifikasi, TIDAK dibangun sebagai view | Bangun halaman kedua sebagai view terpisah bila diminta | Low |
| 6 | Homepage | Header, hero, footer | Tautan "Let's Talk", "Contact Us", "Explore Our Services", "Services", "About", "Testimonials", "Blog", "Shopify Development", "CRO & A/B Testing", "Shopify Migrations", "Shopify Support" menuju tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 7 | Homepage | Testimonials | Kutipan pertama lengkap di situs asli | Kutipan pertama dikutip terpotong di atas ("...ecommerce store. ...") persis seperti di laporan — awal kalimat tidak tercatat | Observasi ulang awal kutipan bila ada | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: header "Haven Supply East" + "Let's Talk", hero "We build high-converting e-commerce experiences" + "We partner with ambitious DTC brands to design, build and optimise Shopify stores that grow revenue.", strip logo klien (13 logo), services (6 layanan + "Explore Our Services"), case studies (7 kartu + deskripsi), testimoni (2 kutipan), footer "Have a Project in Mind?" + "Let's Talk." + "Contact Us" + "Quick Links" + "© 2026 Haven Supply East".
- Animasi §8A: 1/5 Terverifikasi (r1: logo marquee 40 detik/loop, linear, ke kiri; jeda saat hover); 4 baris BELUM dengan durasi "tidak tercatat".
- Tidak ada banner cookie, popup, atau modal di situs; tidak ada yang dibangun terkait cookie.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan "Let's Talk", "Contact Us", "Explore Our Services", "Services", "About", "Testimonials", "Blog", "Shopify Development", "CRO & A/B Testing", "Shopify Migrations", "Shopify Support".
- Awal kalimat kutipan testimoni pertama.
- Durasi / easing baris §8A r2, r3, r4, r5 (tidak tercatat).
- Tablet dan mobile: not verified.
