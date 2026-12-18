# Laporan Beda — Forma Lab One (replika vs situs asli)

- **URL:** https://formalabone.example
- **JENIS SITUS:** Situs studio produk — studio pengembangan produk Hong Kong
- **Tanggal observasi:** 29 Nov 2026 ~15:16 Makkah
- **Sumber:** laporan inspeksi batch-143-dps-onepagelove (laporan-inspeksi-batch-143-dps.md) + replika-pinn-hk-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage saja — halaman kedua Infinity Pillow EKSTERNAL tidak dibangun)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (white, black, lightgrey, yellow, orange, lightblue, dimgrey — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Kartu proyek | Foto hover asli (wanita berbantal pink; material perforasi oranye) | Foto hover memakai blok placeholder berlabel "[GAMBAR]" | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Kartu proyek | Hover mengembang + berubah warna + foto (0,3 detik kartu/foto, blur latar 0,4 detik di kode) | State mengembang dibangun sebagai hover CSS instant (tanpa durasi transisi), sesuai yang teramati | Tidak ada — r2/r3 BELUM; nilai durasi terminal-only tidak dibangun | — |
| 4 | Homepage | Kartu Anekdote + Email | Efek hover tidak terverifikasi (tanpa screenshot) | Kartu Anekdote dan link Email dibangun statis, efek tidak diketahui | Verifikasi efek hover bila screenshot tersedia | Low |
| 5 | Homepage | Featured in | Logo press berupa file SVG (17 logo) | Logo press dibangun sebagai teks ("FINANCIAL TIMES", "GOOD MORNING AMERICA", dst.) | Ganti teks dengan logo SVG asli bila tersedia | Low |
| 6 | Homepage | Featured in | Marquee press ≈42 detik/loop (60 px/detik, turunan lebar strip) | Marquee CSS ≈42 detik/loop, linear, infinite | — | — |
| 7 | Halaman kedua | Infinity Pillow | Situs eksternal formalabone.example (bar Black Friday, hero "COMFORT" / "AWAITS") | Tidak dibangun sebagai view; hanya didokumentasikan di §9; link "formalabone.example ↗" menaut ke situs eksternal | Tidak ada — halaman kedua EKSTERNAL, sesuai aturan | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk intro Inggris yang berakhir ".." (dua titik), paragraf Cina, keempat kartu proyek, strip press ("FINANCIAL TIMES", "GOOD MORNING AMERICA", "POPULAR MECHANICS", "The Verge", "Esquire", "Monocle", "CN Traveler", "Forbes", "New York"), blok kontak, dan footer "Forma Lab One © 2011-2026".
- Satu kolom tengah sempit di latar putih, tanpa navigation bar, logo outline tiga persegi membulat, empat kartu abu-abu muda membulat, strip press, kontak, footer dua baris.
- Marquee press ≈42 detik/loop sesuai nilai terukur terminal (turunan lebar strip).
- §8A 1/4 sesuai keputusan parent: r1 Terverifikasi (≈42 detik/loop), r2–r4 BELUM.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Durasi §8A r2–r4: tidak tercatat. (Nilai terminal — kartu + foto 0,3 detik, blur latar 0,4 detik — hanya di section INSPEKSI TERMINAL; hanya r1 yang diisi.)
- Efek hover kartu Anekdote dan link Email (screenshot hover tidak terkirim).
- Tablet dan mobile: not verified.
