# Laporan Beda — Studio Curriculum Works (replika vs situs asli)

- **URL:** studiocurriculumworks.example
- **JENIS SITUS:** Proyek tipografi / type design
- **Tanggal observasi:** 29 Nov 2026 ~13:58 Makkah
- **Sumber:** laporan inspeksi batch-132-dps-siteinspire (laporan-inspeksi-batch-132-dps.md) + replika-studiocurriculumworks-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view halaman ITALICS)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (merah terang, nyaris hitam, hitam, putih — bukan kode hex terukur); font memakai keluarga generik sans-serif/monospace | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Area tengah | Area merah besar tempat gambar diharapkan; gambar tidak terlihat (pending, 0×0) | Blok placeholder berlabel "[GAMBAR] image.gif — gambar tidak terlihat saat observasi" di atas bidang merah | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 3 | Homepage | Tiga tautan besar | Hover: huruf solid hitam menjadi outline putus-putus / bertitik (r1 BELUM) | Hover state instan tanpa gerak: huruf menjadi outline (teks transparan dengan garis tepi) | Tidak ada — hover state instan sesuai observasi | — |
| 4 | Homepage | Header | Di ronde hover 2, header "TYPE / Studio Curriculum Works" tampak terdistorsi, outline putus-putus menumpuk huruf solid | Header dibangun normal (solid), distorsi tidak direplika | Tidak ada — distorsi adalah anomali satu still, bukan perilaku yang dibangun ulang | — |
| 5 | Homepage | Footer | "Typefaces Used: Pixel Sixty, Benchmark, Narrow Grotesk, Grotesk" | Dibangun sebagai teks verbatim saja; bukan font-family di CSS build | Tidak ada — sesuai aturan | — |
| 6 | Homepage | Semua | Animasi headline 38 detik linear infinite pada H1 "Type" (nilai CSS terukur, terminal-only) | Tidak dibangun sebagai animasi; header statis | Tidak ada — elemen tidak teramati sebagai animasi di screenshot, nilai terminal-only | — |
| 7 | Semua | Semua | Homepage + halaman ITALICS terpisah | Satu file index.html; ITALICS sebagai view internal | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "Studio Curriculum Works INVESTIGATES HOW DIGITAL TOOLS HAVE TURNED TYPOGRAPHY INTO A FLUID, PROGRAMMABLE PRACTICE WHERE MAKING AND DESIGNING MERGE.", paragraf panjang tentang tipografi yang fluid, "Made with Loopworks", footer "Designed and developed by Mara Quell for the Typography & Interaction course at The Halden School of Design" dan "© 2025 MARA QUELL", serta isi atas halaman ITALICS ("Ilya Varek", "Letters from The Temporary State", "March 26, 2019", "YOU SHOULD START MAKING ITALICS IF YOU WANT PEOPLE TO BUY YOUR FONTS.", "Friendly advice,", "2017", "Is It Really Necessary?").
- Animasi §8A r1 (hover tautan) dibangun sebagai hover state instan tanpa gerak; durasi "tidak tercatat", sesuai keputusan parent (0/1).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku klik "WYSIWYG" dan "TYPEFACE AS PROGRAMME" serta isi halaman tujuannya.
- Isi halaman ITALICS di bawah bagian atas (halaman tidak di-scroll).
- Durasi §8A r1: tidak tercatat.
- Tablet dan mobile: not verified.
- Nilai terminal (animasi headline 38 detik) hanya di section INSPEKSI TERMINAL — tidak mengisi §8A dan tidak dibangun di replika.
