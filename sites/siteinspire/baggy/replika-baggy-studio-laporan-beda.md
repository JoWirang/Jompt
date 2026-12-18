# Laporan Beda — Monolith Atelier Co (replika vs situs asli)

- **URL:** https://monolithatelierco.example
- **JENIS SITUS:** Situs studio web design & Monolith Atelier Co
- **Tanggal observasi:** 28 Nov 2026, ~03:24–03:26 Makkah, Env 1 (observasi ulang)
- **Sumber:** laporan inspeksi ulang DPS batch 62 (laporan-inspeksi-batch-62-dps-ulang-508.md) — bagian No. 508 — + replika-baggy-studio-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage saja, tanpa halaman kedua)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua gambar | Kartu work memakai gambar/foto proyek | TANPA gambar sama sekali — build hanya teks dan placeholder berlabel [GAMBAR] | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu — bukan kode terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Hero | Hero teks + tautan "Learn more" | Sama; tautan "Learn more" inert (tujuannya tidak tercatat) | Tidak perlu diperbaiki — tujuan tidak tercatat | Low |
| 4 | Homepage | "Our Work" | 7 kartu dalam carousel (Gelée sempat terpotong di tepi kanan; geser kanan menampilkan sisanya) | Ketujuh kartu ditampilkan sekaligus dalam grid, tanpa carousel | Replika carousel bila kontrol gesernya terdokumentasi | Low |
| 5 | Homepage | Pill section | Pill kecil kiri atas, label diklaim berganti mengikuti section saat scroll (BELUM terverifikasi) | Pill ditampilkan statis berlabel "Our Work", tanpa perubahan label | Verifikasi perilaku label saat scroll; sampai saat itu biarkan statis | Low |
| 6 | Homepage | Kartu work | Hover diklaim menampilkan overlay "Open in new tab" (BELUM terverifikasi) | Tidak ada efek hover pada kartu | Verifikasi efek hover; sampai saat itu jangan ditambah | Low |
| 7 | Homepage | "Our Services" | 4 tab (Scope, Strategy, Build, Support); tab default tidak tercatat | Tab Scope aktif sebagai default; klik tab mengganti deskripsi | Catat tab default bila teramati | Low |
| 8 | Homepage | Prompt newsletter | Prompt "Interested in our newsletter?" dengan tombol "+" di kanan atas | TIDAK ADA di build — masuk §12 saja | Tidak perlu diperbaiki — prompt tidak diklik saat observasi | Low |
| 9 | Homepage | Footer / Learning / Studio | TIDAK TERDOKUMENTASI di laporan ulang (hanya ada di laporan pertama yang terkontaminasi) | TIDAK ADA di build | Jangan ditambah dari laporan pertama yang terkontaminasi; observasi ulang diperlukan bila seksi ini mau dibangun | Low |
| 10 | Semua | Semua | Tombol/tautan "Menu" dan "Learn more" mengarah ke tujuan masing-masing | Semua inert (data-dead) karena tujuannya tidak tercatat saat observasi | Tidak perlu diperbaiki — tujuan tidak tercatat | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Hero: "We collaborate with leading designers to build original, conversion-focused websites." + "Learn more".
- Featured Project: "In Common With" / "Made-to-order lighting, bridging worlds old and new."
- "Our Work": intro "We build and deploy innovative user experiences, find solutions to complex technical requirements, and enable growth." + 7 kartu "Eadem — Skincare", "Comme Si — Apparel", "Quarters — Home", "Gelée — Food & Drink", "Faccia Brutto — Food & Drink", "Blake Brown — Haircare", "Bink — Home" (Quarters = "Home", bukan "Objects & Interiors").
- "Our Services": "We offer technical scoping, top-notch Monolith Atelier Co, and uninterrupted ongoing support all in one place." + 4 tab Scope / Strategy / Build / Support dengan deskripsi verbatim.
- Testimonial: "We love working with the team at Monolith Atelier Co - they’re super responsive, extremely organized and great at what they do! They’ve found that sweet spot between functionality and simplicity, building us a beautiful and intuitive website." — Marie Amouzame, Brooklyn, NY, Client, Eadem.
- Animasi §8A: gambar kartu work fade/reveal saat scroll diterapkan; pill label, hover kartu, hover "Menu", dan reload — ditandai BELUM TERAMATI, tidak dibuat sebagai animasi.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perubahan label pill sticky saat scroll (daftar label lengkap tidak terverifikasi ulang).
- Efek hover kartu work ("Open in new tab") dan hover "Menu".
- Posisi scroll setelah reload.
- Tab layanan yang aktif secara default.
- Kontrol geser carousel "Our Work".
- Urutan vertikal persis testimonial terhadap seksi lain.
- Warna, nama font, lebar maksimum, padding sisi, dan radius sudut.
- Durasi / easing semua animasi (tidak tercatat; tidak ada inspeksi terminal untuk situs ini).
- Isi/efek prompt newsletter "Interested in our newsletter?".
- Tujuan tautan "Learn more" dan pill "Menu".
- Seksi "Learning", footer, dan halaman "Studio" — hanya ada di laporan pertama yang terkontaminasi; kebenarannya tidak dapat dipastikan dari laporan ulang (JANGAN memakai teks laporan pertama itu).
- Tablet dan mobile: not verified.
