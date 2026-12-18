# Laporan Beda — Tomasz Novak Collective (replika vs situs asli)

- **URL:** https://tomasznovakcollective.example
- **JENIS SITUS:** Portfolio / galeri studio (design, research and innovation studio)
- **Tanggal observasi:** 29 Nov 2026
- **Sumber:** laporan inspeksi DPS batch-184-dps-siteinspire (laporan-inspeksi-batch-184-dps.md) + replika-www-dia-studio-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman About sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Grid | Thumbnail karya asli (sebagian besar hitam-putih, dengan kata-kata di dalamnya) | Blok placeholder abu-abu/hitam dengan kata-kata yang terbaca dari laporan (thumbnail asli tidak disalin) | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Grid | Grid loading tidak konsisten (0 ter-decode load 1, 8 baris pertama load 2, 210/225 unavailable belakangan) | Grid tampil penuh sekaligus (state load 2 / setelah scroll); state kosong load 1 tidak direplika sebagai state terpisah | Replika state loading bila perilaku loadingnya terverifikasi | Low |
| 3 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu — bukan kode hex terukur); font memakai keluarga generik sans-serif/serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | Semua section | Durasi / easing animasi persis | Tidak ada animasi timed di build — semua §8A BELUM, durasi "tidak tercatat" | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 5 | Homepage | Bawah layar | Strip tipis "[ Privacy Policy ] [ Accept ]" di bawah layar | TIDAK dibangun (aturan program: banner cookie/privacy tidak pernah dibangun; teksnya hanya dicatat di §12 spesifikasi) | Tidak ada — sesuai aturan | — |
| 6 | Homepage | Grid | Kata-kata thumbnail selain yang dikutip di laporan (sebagian besar terlalu kecil/redup untuk dibaca) | Hanya kata-kata yang terbaca dari laporan yang ditampilkan; thumbnail lain memakai kata yang sama berulang | Kutip kata thumbnail lain dari situs asli bila terbaca | Low |
| 7 | About | Seksi bawah | Seksi Writing, Lectures & Workshops, Editorial Features & Contributions (ada di struktur halaman) | Tidak ada di build (tidak tertangkap di screenshot — tidak dikarang) | Observasi seksi bawah About dan tambahkan isinya | Medium |
| 8 | Semua | Semua | Homepage + About sebagai halaman terpisah (URL berbeda) | Satu file index.html; About sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 9 | Homepage, About | Navigasi | Tautan "Process", "Index", "[ Filter ]", "[ Search ]", "[ Partners ][ Contact ][ Writing ][ Lectures & Workshops ][ Editorial Features & Contributions ]" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header homepage persis: "Tomasz Novak Collective is a design, research and innovation studio.", "Work" (hitam), "About", "Process", "Index" (abu-abu), "[ Filter ]" di tengah di bawah navigasi, "[ Search ]" di kanan atas.
- Grid padat berisi thumbnail kecil hitam-putih dengan kata-kata yang terbaca: baris pertama "wholier", "Verizon", "mailchimp", "SARAH LEVEY", "SQUARESPACE", "LOYAL", "Kitsuné", "future future future"; setelah scroll "RISE GRIND SHINE AGAIN", "flodesk", "SET SET SET SET", "GIDI", "Richard Neutra Adolf Loos Beverly Thorn Pierre Koenig", "ASTROPHYSICS DRAW AUGMENTED", "the beat", "Embody the icon", "5G just got real.", "A_D_A", "clyde stubblefield".
- Judul kanan-atas berubah mengikuti kursor/scroll sebagai instant swap: "A-Trak Box Set" di atas, "Squarespace x Secret7" saat scroll, "Nuits Sonores" saat hover thumbnail pertama.
- Hover "About": "About" menjadi hitam dan judul kanan-atas menghilang.
- Header tetap di atas saat scroll.
- Halaman About persis: "Tomasz Novak Collective", navigasi, "[ Search ]", "[ Partners ][ Contact ][ Writing ][ Lectures & Workshops ][ Editorial Features & Contributions ]", pengantar besar "Tomasz Novak Collective (DEE-ah) is a design, research and innovation studio based in the French Alps, originally founded in 2009 in SoHo, New York. We build kinetic identity systems, typographic systems, and generative tools.", "Partners" (Meg Donohoe dan Mitch Paone beserta deskripsinya), "Contact" ("New Business: hello@tomasznovakcollective.example", "Press & Speaking Inquiries: hello@tomasznovakcollective.example", "Portfolios: hello@tomasznovakcollective.example", "Social: Instagram, Linkedin", "Locations: New York, Chamonix", "Members of AGI").
- Animasi §8A: 0 Terverifikasi, 5 BELUM — tidak ada animasi yang dikarang di build.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Kata-kata thumbnail selain yang dikutip di §7.1 dan §7.2 spesifikasi.
- Seksi bawah About (Writing, Lectures & Workshops, Editorial Features).
- Tujuan tautan "Process", "Index", "[ Filter ]", "[ Search ]", dan tautan section About.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
