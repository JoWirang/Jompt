# Laporan Beda — Index Weekly Lab (replika vs situs asli)

- **URL:** https://indexweeklylab.example
- **JENIS SITUS:** Situs studio desain — strategy, brand, dan product design
- **Tanggal observasi:** 29 Nov 2026 ~15:16 Makkah
- **Sumber:** laporan inspeksi batch-143-dps-onepagelove (laporan-inspeksi-batch-143-dps.md) + replika-hurdle-studio-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Work internal)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (skyblue, white, black, lightgrey, dimgrey — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Awan shader WebGL prosedural (bentuk berubah via noise flow) | Awan digambar sebagai bentuk putih yang drift lambat dengan laju ~12 px/detik via JS | Ganti dengan shader WebGL bila tersedia | Medium |
| 3 | Homepage | Hero | Heading hero tidak ada di screenshot pertama load 1, muncul di load berikutnya (entrance 0,45 detik + delay 0,55 detik di kode) | Heading dibangun hadir (state akhir), tanpa entrance | Tidak ada — r3 BELUM, tidak ada mid-transition yang tertangkap; entrance terminal-only tidak dibangun | — |
| 4 | Homepage | Kartu work | Gambar/foto asli kartu Buildplus dan Pludoo | Blok placeholder berlabel "[GAMBAR]" | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 5 | Homepage | Kartu service | Teks kartu Brand, Website, Product, Development terpotong di tepi screenshot | Teks dibangun terpotong apa adanya (sesuai screenshot) | Lengkapi teks bila teks penuh teramati | Low |
| 6 | Homepage | Header | Header sticky menumpuk heading services saat scroll | Header dibangun fixed; perilaku menumpuk dicatat di §11 | Tidak ada — perilaku dicatat apa adanya | — |
| 7 | Homepage | Kartu service | Link "EXPLORE … →" muncul saat hover (0,3 detik di kode) | Link muncul saat hover (instant, tanpa durasi transisi); kartu Website menampilkan link default | Tidak ada — r5 BELUM; durasi terminal-only tidak dibangun | — |
| 8 | Work | Header | Header berubah hitam-di-putih setelah scroll melewati hero biru | Header view Work dibangun hitam-di-putih setelah scroll | — | — |
| 9 | Homepage | Marquee logo | Marquee logo 100 detik/loop (linear, infinite) | Marquee CSS 100 detik/loop, linear, infinite | — | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "Strategy, brand, and product design for teams ready to grow.", "TRUSTED & RECOMMENDED BY", strip logo "Buildplus", "Product Hunt", "pludoo", "Combinator", "LADDER", teks kartu work dan service (termasuk yang terpotong), "[cut] and technology, to build systems that flex as your future unfolds.", "EXPLORE STRATEGY →", "EXPLORE WEBSITE →", dan footer "© Index Weekly Lab Studio 2026. All rights reserved."
- Hero langit biru setinggi viewport dalam panel membulat di bingkai putih, header sticky/fixed, strip logo marquee, dua kartu work, lima kartu service, footer.
- Marquee logo 100 detik/loop dan drift awan ~12 px/detik sesuai nilai terukur terminal.
- §8A 2/7 sesuai keputusan parent: r1 Terverifikasi (100 detik/loop), r2 Terverifikasi (tidak tercatat), r3–r7 BELUM.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Durasi §8A r2–r7: tidak tercatat. (Nilai terminal — entrance heading 0,45 detik + delay 0,55 detik, reveal EXPLORE 0,3 detik, header 0,2 detik, laju awan ~12 px/detik — hanya di section INSPEKSI TERMINAL; hanya r1 yang diisi.)
- Teks penuh kartu Brand, Website, Product, Development (terpotong di screenshot).
- Tablet dan mobile: not verified.
