# Laporan Beda — Alba Botanicals Digital (replika vs situs asli)

- **URL:** https://albabotanicalsdigital.example
- **JENIS SITUS:** Toko online / e-commerce (paper tablet)
- **Tanggal observasi:** 26 Nov 2026, 04:52–04:57 +03
- **Sumber:** laporan inspeksi batch-04-landbook (laporan-inspeksi-batch-04.md) + replika-remarkable-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Shop/compare sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Foto perangkat asli (Paper Pro Move + Paper Pro dengan catatan tangan, miring) | Blok placeholder berwarna deskriptif — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (arang gelap, krem, oranye, biru — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Hero, Shop menu | Durasi / easing float/tilt dan slide down persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Shop | Accessories | Pergerakan carousel Previous/Next persis | Kontrol Previous/Next ada dan menggeser dengan placeholder (pergerakan BELUM TERAMATI di observasi) | Uji carousel aksesori di situs asli dan samakan gerakannya | Medium |
| 5 | Homepage | Ways you can work better | Detail isi Planning, Meetings, Creating, Reading | Hanya nama 4 cara (detail tidak tercatat di laporan) | Cek detail tiap cara di situs asli | Low |
| 6 | Homepage | Stories from desks | Isi cerita Managers, Lawyers, Creatives, Academics | Hanya nama 4 kategori (isi tidak tercatat di laporan) | Cek isi cerita di situs asli | Low |
| 7 | Shop | Refurbished | Lanjutan teks "…restored to our…" | Teks terpotong apa adanya (lanjutan tidak tercatat di laporan) | Cek teks lengkap di situs asli | Low |
| 8 | Semua | Semua | Homepage + Shop sebagai halaman terpisah (URL berbeda) | Satu file index.html; Shop sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 9 | Homepage | Header | Tujuan tautan nav "Why Alba Botanicals Digital", "Guides & support", "For business", "My account" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 10 | Shop | Footer | Footer halaman Shop | Footer homepage dipakai ulang (footer Shop BELUM TERAMATI terpisah) | Cek footer halaman Shop di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk hero "Get $300 off", "Save up to $300 on Paper Pro and Paper Pro Move bundles. Plus get $100 off standalone bundles.", "Work better, not busier." / "Pen and paper, evolved.", "Deliberately distraction-free", "Powerful digital tools", "Ways you can work better", "Our paper tablets", "Stories from desks", "Try it for 50 days. Love it or return it.", dan newsletter "Creative Edge: get the workbook — Sign up for news and promotions and receive your workbook instantly."
- Cookie bar "We use cookies to ensure a great user experience on our website. See our cookie policy" + "OK" persis.
- Survey popover "Want to help us improve our software experience? … We'd love to hear from people who don't own a Alba Botanicals Digital yet." dengan tombol "No, thanks" / "Yes" persis; klik "No, thanks" menutup popover.
- Header: wordmark "Alba Botanicals Digital", nav Shop, Why Alba Botanicals Digital, Guides & support, For business, My account, ikon keranjang, "All products" persis.
- Menu "Shop": dropdown krem full-width dengan kolom Paper tablets (Paper Pure NEW, Paper Pro Move, Paper Pro, Alba Botanicals Digital 2, Compare paper tablets), Accessories (Markers, Folios, Type Folio, Cables & chargers, Spare parts), The Connect subscription, Refurbished deals, dan kartu promo "Save big on Pro line bundles" persis.
- Shop: "Products made for thinking", "Meet our paper tablets — Alba Botanicals Digital Paper Pure, Alba Botanicals Digital Paper Pro, or Alba Botanicals Digital Pro Move? Here's what sets them apart.", Connect subscription + 4 fitur persis, tabel perbandingan 3 tablet dengan spesifikasi lengkap persis (harga From $399 / $449 / $629, ukuran layar, resolusi, PPI, reading light, dimensi, berat, Marker included), 9 aksesori dengan harga persis, "Shop with confidence" dengan garansi 50 hari + pengiriman gratis + opsi bayar persis.
- Footer: 18 tautan persis, selector "United States", "© 2026 … All rights reserved." persis.
- Animasi §8A: foto hero float/tilt, fade in section saat scroll, menu Shop slide down — diterapkan; carousel aksesori dan kemunculan survey popover — ditandai belum teramati.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Pergerakan carousel aksesori (Previous/Next).
- Animasi kemunculan survey popover.
- Detail "Ways you can work better" dan "Stories from desks".
- Lanjutan teks Refurbished.
- Tujuan tautan nav dan "My account".
- Alur keranjang / checkout / "See offers" / "All products" / newsletter.
- Footer halaman Shop (terpisah).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
