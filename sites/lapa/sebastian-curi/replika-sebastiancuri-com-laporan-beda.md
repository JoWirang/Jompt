# Laporan Beda — Klara Holm Systems (replika vs situs asli)

- **URL:** https://klaraholmsystems.example
- **JENIS SITUS:** Portofolio seniman / ilustrator (Paintings, Prints, Works on Paper)
- **Tanggal observasi:** 29 Nov 2026 ~12:56 Makkah
- **Sumber:** laporan inspeksi batch-128-dps-lapa (laporan-inspeksi-batch-128-dps.md) + replika-sebastiancuri-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Paintings; tanpa header/footer konvensional)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, pink magenta, biru — bukan kode hex terukur); font memakai keluarga generik sans-serif/monospace | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Ilustrasi dua anjing dan tanaman dalam pot (blank putih di dua load pertama, ilustrasi muncul belakangan — slow load) | Blok placeholder berlabel "[GAMBAR] Ilustrasi: dua anjing dan tanaman dalam pot di atas tanah abu-abu-hijau pucat" — tampil langsung, tanpa simulasi blank putih | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 3 | Homepage | Paintings | Gambar lukisan asli (reload blank putih sesaat — slow load) | Blok placeholder berlabel "[GAMBAR] …" per lukisan | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 4 | Homepage | Nama | "Klara Holm Systems" terpotong di kedua tepi | Nama sangat besar dengan overflow tersembunyi, terpotong di kedua tepi — sama seperti aslinya | Tidak ada | — |
| 5 | Semua | Semua | Homepage + halaman Paintings terpisah | Satu file index.html; Paintings sebagai view internal | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk nama "Klara Holm Systems", pernyataan studio yang terpotong ("Klara Holm Systems ESTABLISHED HIS STUDIO IN 2019 AND SINCE THEN HAS SPLIT HIS TIME WORKING ON A BROAD RANGE"), typo "FOR INQUIRES PLEASE EMAIL TO hello@klaraholmsystems.example", navigasi bawah ("PRINTS", "WORKS ON PAPER", "PAINTINGS", "INFORMATION", "ARCHIVE"), dan seluruh teks halaman Paintings ("TWO TIMES RED (2026)", "39X29 in (100 x 73 cm)", "TO PLANT A GARDEN IS TO BELIEVE IN TOMORROW (2026)", "40X50 in (101,6 x 127 cm)").
- Panel tiga lingkaran (pink magenta, hitam, biru) di atas panel abu-abu pucat.
- Navigasi bawah fixed, tetap terlihat saat scroll.
- Tidak ada header/footer konvensional — sesuai aslinya.
- Animasi §8A r1–r3 tidak dibangun — semuanya BELUM, durasi "tidak tercatat", sesuai keputusan parent; r4 excluded (navigasi fixed).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Apakah area hero adalah video atau ilustrasi diam (blank putih lalu ilustrasi diam; 6 file video autoplay+loop+muted terkonfirmasi di HTML menurut terminal, durasi tiap video tidak terukur).
- Perilaku hover navigasi bawah (tidak ada perubahan terlihat; semua aturan a:hover di CSS kosong).
- Perilaku klik PRINTS, WORKS ON PAPER, INFORMATION, ARCHIVE.
- Durasi / easing baris §8A r1–r3 (tidak tercatat).
- Tablet dan mobile: not verified.
