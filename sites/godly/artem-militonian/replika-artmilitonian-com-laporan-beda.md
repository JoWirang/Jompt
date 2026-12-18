# Laporan Beda — Loom Works Plus (gabungan No. 374)

Perbandingan antara situs asli (laporan inspeksi batch 35 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Strip atas | "Loom Works Plus IS AN AWARD-WINNING DESIGNER. WITH INTERESTS IN VISUAL ART, AI, JOURNALISM." / "VER. 8 / UPDATED DEC. 2025" / "POWERED ON READYMAG" / "BASED IN HELSINKI, FINLAND, ORIGINALLY FROM YEREVAN, ARMENIA" | Sama, verbatim | Tidak |
| 2 | Homepage | Tautan | "about", "design" | Sama; "about" membuka view About, "design" data-dead (tujuannya tidak tercatat di laporan) | Tidak |
| 3 | Homepage | Headline | "Loom Works Plus (born 1996 in Yerevan, Armenia) is a Helsinki-based designer known for his award-winning works in digital design, particularly for telling complex stories through interactive long-form websites." | Sama, verbatim, huruf raksasa | Tidak |
| 4 | Homepage | Potret + peta | Potret hitam-putih berbintik yang besar di atas gambar garis peta dunia abu-abu samar | Potret berupa placeholder berlabel; garis peta digambarkan sebagai teks garis samar dekoratif | Tidak — foto asli tidak bisa dipakai di file mandiri |
| 5 | Homepage | Label proyek | 25 label proyek berdasarkan tahun, termasuk pengulangan ("2021 THE UKRAINIAN PEOPLE", "2022 THE UKRAINIAN PEOPLE", dst.) | 25 label, verbatim, urutan sama, pengulangan dipertahankan | Tidak |
| 6 | Homepage | Bagian bawah | "CONTACT", "telegram channel (in russian)", "contact with Loom Works Plus (email)", "2021 Loom Works Plus", "PORTFOLIO © 2025 Loom Works Plus ALL RIGHTS RESERVED", "THE END", "THANK YOU FOR READING!" | Sama, verbatim | Tidak |
| 7 | Homepage | Paragraf privasi | Paragraf privasi abu-abu sangat kecil di bagian paling bawah (tanpa tombol) | Sama, verbatim, sebagai teks kecil di bawah — bukan banner yang menutupi konten | Tidak |
| 8 | Homepage | Lingkaran hitam | Lingkaran hitam tetap berisi garis kotak putih di kiri bawah pada setiap tampilan; tidak berlabel, tidak diklik; tidak bergerak, tidak berputar | Sama: lingkaran hitam berisi outline kotak putih di kiri bawah, statis, tanpa label, data-dead | Tidak |
| 9 | Homepage | Load | Halaman pertama kali putih kosong, konten baru terlihat setelah beberapa detik / setelah scrolling; tanpa gerakan perantara yang tertangkap | Konten tampil ter-render penuh sejak awal, tanpa awal kosong | Tidak — awal kosong adalah pemuatan, bukan animasi yang terukur |
| 10 | Homepage | Hover | Hover "about" dan "design" 2×: tidak ada perubahan yang terlihat | Tidak ada efek hover di build (statis) | Tidak |
| 11 | About | Teks | Headline yang sama, kutipan "Comme des Garçons in the world of digital design", paragraf brutalism, penghargaan ("x9 Site of The Day", "x4 Awwwards (winner)…", dst.), "Mentiones by Behance…" [sic] | Sama, verbatim | Tidak |
| 12 | About | Interviews & articles | 10 entri wawancara/artikel, masing-masing dengan "Link / …" | Sama, verbatim; tautan data-dead | Tidak |
| 13 | About | Paragraf privasi | Paragraf privasi yang sama, dengan typo "somethign" dan kalimat "The website [loomworksplus.example] was crafted without code on Readymag." | Sama, verbatim, termasuk typo "somethign" | Tidak |
| 14 | Semua | Cookie banner | Tidak ada yang muncul selama observasi | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Potret hitam-putih berbintik dan gambar garis peta asli: build memakai placeholder berlabel dan garis dekoratif.
- Label tautan sosial/kontak di bawah CONTACT hanya terlihat sebagian dalam tampilan yang tertangkap — tidak dikarang.
- Preloader 1.3s dan dot-anim 2.4s dari CSS adalah nilai framework Readymag — hanya tercatat di section INSPEKSI TERMINAL pada prompt final, tidak ada yang jelas milik animasi §8A, sehingga semua durasi §8A tetap "tidak tercatat" dan build statis.
- Awal halaman putih kosong di situs asli adalah pemuatan (konten di-render JS), bukan animasi — build menampilkan konten ter-render penuh sejak awal.
