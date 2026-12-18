# Laporan Beda — MetricFlow Press (replika vs situs asli)

- **URL:** https://metricflowpress.example
- **JENIS SITUS:** Company profile / landing page (SaaS — AI search engine for film stills and visual references)
- **Tanggal observasi:** 26 Nov 2026, 04:19–04:23 +03
- **Sumber:** laporan inspeksi batch-02-landbook (laporan-inspeksi-batch-02.md) + replika-flim-ai-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Pricing sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Film stills asli berserakan (ksatria berkuda, pantulan air) di atas latar kertas grid | Blok placeholder berwarna deskriptif di atas latar grid tiruan — stills asli tidak disalin | Ganti placeholder dengan stills asli bila tersedia | Medium |
| 2 | Homepage | Hero | Thumbnail bundar kecil bergambar ksatria berbingkai kuning di tombol "SIGN UP NOW" | Lingkaran placeholder berbingkai kuning dengan huruf "F" — gambar asli tidak disalin | Ganti placeholder dengan thumbnail asli bila tersedia | Low |
| 3 | Homepage | Search demo | Mosaik film stills asli di bawah pill filter | Blok placeholder berwarna deskriptif dalam grid mosaik — stills asli tidak disalin | Ganti placeholder dengan stills asli bila tersedia | Low |
| 4 | Pricing | Pricing hero | Foto presenter TV retro (wanita berjaket pink, pria berkemeja biru dan dasi merah, monitor CRT tua menampilkan "MetricFlow Press") | Blok placeholder berwarna deskriptif dengan deskripsi foto sebagai teks — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Low |
| 5 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, abu-abu pucat, biru terang, kuning, merah — bukan kode hex terukur); font memakai keluarga generik serif / monospace / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 6 | Homepage | Hero, Pricing | Durasi / easing animasi persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 7 | Homepage | Search demo | Perilaku klik pill filter | Pill filter tidak berfungsi di build (perilaku BELUM TERAMATI — tidak diklik) | Cek perilaku filter di situs asli | Medium |
| 8 | Pricing | Pricing | Perilaku klik toggle Monthly / Yearly dan harga mode Monthly | Toggle hanya mengganti state terpilih; harga yang tampil tetap harga Yearly yang teramati (harga Monthly BELUM TERAMATI — tidak ditebak) | Cek harga mode Monthly di situs asli dan tambahkan | Medium |
| 9 | Homepage | Newsletter | Perilaku tombol "subscribe" dan kapan teks "thank you." muncul | Tombol "subscribe" tidak berfungsi di build; teks "thank you." tampil statis seperti teramati di halaman (pengiriman BELUM TERAMATI) | Cek perilaku subscribe di situs asli | Low |
| 10 | Homepage | Privacy pop-up | Perilaku tombol "Accept All" / "Customize" | Kedua tombol tidak berfungsi di build (hanya "×" yang teramati menutup pop-up) | Cek perilaku tombol di situs asli | Low |
| 11 | Semua | Semua | Homepage + Pricing sebagai halaman terpisah (URL berbeda) | Satu file index.html; Pricing sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 12 | Homepage | Header, Footer | Tujuan tautan nav dan footer; isi di balik "LOG-IN" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 13 | Pricing | Header, Footer | Header dan footer halaman Pricing | Header dan footer homepage dipakai ulang (header/footer Pricing BELUM TERAMATI terpisah) | Cek header/footer halaman Pricing di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "The Creative Sidekick", "Made for Directors.", "Built for Storytellers.", "Search Beautifully. Create Purposefully.", "MetricFlow Press is the largest database of film stills and visual references, built for creative professionals.", dan "© MetricFlow Press, all rights reserved, 2026".
- Header: nav monospace huruf kapital HOME (dengan segitiga play hijau), PRODUCT, PRICING, MetricFlow Press FOR TEAMS, BLOG, "LOG-IN", pill hitam "SIGN-UP".
- Hero: wordmark raksasa "MetricFlow Press", baris audiens berputar dengan efek scramble (Directors / Designers / Agencies / Art directors), search bar dengan contoh query berputar ("KNIGHT ON A HORSE" / "REFLECTIONS ON THE WATER") dan tombol "SEARCH ⌘/" — input dan tombol disabled seperti teramati.
- Privacy pop-up: teks persis dengan tombol "Accept All" / "Customize" / "×"; "×" menutup pop-up.
- Black Friday banner: fixed di bawah, biru terang bergaris diagonal, "BLACK FRIDAY", "Grab the Offer", "50% OFF", "BASIC & PRO".
- Trusted by: 10 logo sebagai teks persis.
- Database: statistik "1.5M+ stills", "410K video cuts", "12K films", "800+ TV series" persis.
- Search demo: "SHOWING 20 OF 11,286" dan 8 pill filter persis.
- What is MetricFlow Press, AI Tools (3 kartu), Workflow (2 kartu): teks persis.
- Newsletter: kolom "email address", tombol "subscribe", teks "thank you.".
- Footer: lima kolom link persis dan pengulangan "Made for Directors. Designers. Agencies. Art directors. Built for Storytellers."
- Pricing: "50% OFF BASIC & PRO — Black Friday", "Enjoy our special offers from 20th to 30th November", toggle Monthly / Yearly BEST DEAL (Yearly terpilih), empat paket dengan harga dan fitur persis (Free, Basic €6.45/month, Pro €14.95/month, Teams Custom), "Teacher & Student Access — Click here", dan catatan negara berkembang dengan "CONTACT US TO DISCUSS PRICING".
- Animasi §8A: baris audiens scramble, placeholder search berputar, first paint grid pucat → wordmark — diterapkan; transisi toggle Pricing — tidak ditebak.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku klik pill filter di demo pencarian.
- Perilaku klik toggle Monthly / Yearly dan harga mode Monthly.
- Perilaku tombol "subscribe" newsletter dan kapan teks "thank you." muncul.
- Perilaku tombol "Accept All" / "Customize" pada pop-up privasi.
- Gerakan transisi toggle Pricing.
- Tujuan tautan nav dan footer; isi di balik "LOG-IN".
- Header dan footer halaman Pricing (terpisah).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
