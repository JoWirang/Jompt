# Laporan Beda — OrbitQuest Press (gabungan No. 538)

Perbandingan antara situs asli (laporan inspeksi batch 68) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Logo "OrbitQuest Press", "get real" miring, pill "Sign up", tombol hamburger | Sama, verbatim; hamburger dan "Sign up" statis (tidak membuka menu/form) | Tidak — isi menu hamburger tidak teramati |
| 2 | Homepage | Hero | "OrbitQuest Press AI and the marketer", "A DATA REPORT BY OrbitQuest Press", pita waveform ungu-dan-cyan, paragraf intro, catatan "Note: …" | Sama; pita waveform berupa band gradien ungu-cyan-magenta | Tidak |
| 3 | Homepage | Slot gambar gagal | Satu slot lebar hanya menampilkan deskripsi sebagai teks polos: "Audio waveform visualization in purple and cyan with AI question about banning AI and subtitle text" | Placeholder berlabel dengan teks deskripsi tersebut | Tidak — gambarnya tidak dikarang |
| 4 | Homepage | Table of contents | 4 entri + kutipan; hover entri pertama berubah ungu terang/magenta | 4 entri + kutipan sebagai anchor internal; tanpa efek hover warna | Tidak — hover TOC berstatus BELUM TERAMATI (§8A nomor 3) |
| 5 | Adoption | Angka settled | 95%/5%, 88%, 79%, 40% (teks berjalan/kartu settled) | Sama, dengan animasi count-up stand-in 1,2 detik saat masuk pandangan | Tidak — durasi asli "tidak tercatat", nilai stand-in diungkap di §11 |
| 6 | Adoption | Bar reliance | Label RELY ON IT / DEPEND ON IT / USE IT REGULARLY / USE IT OCCASIONALLY / AVOID IT dengan persentase bar | Label dibangun sebagai baris teks; persentase tidak dibangun | Tidak — persentase bar hanya terlihat mid-count (5/29/38/13/4 vs 4/22/27/9/2), nilai settled tidak tertangkap |
| 7 | Adoption | Use cases | "63%" / "41%" / "19%" pada kartu "Marketers' most common AI use cases" | Hanya label use case yang dibangun; persentase tidak dibangun | Tidak — persentase tidak masuk daftar angka settled yang diizinkan brief drafting |
| 8 | Adoption | "How marketers feel" | Angka display (HOPEFUL / NEUTRAL / SKEPTICAL) | Angka tidak dibangun; hanya heading + carousel kutipan | Tidak — angka hanya terlihat mid-count (30/13/6 vs 48/19/8) |
| 9 | Semua | Carousel kutipan | MARKETER TAKE 1/5, Trust 1/6, CONSUMER TAKE 1/5, "Hear from marketers" 1/5, job security 1/3, MARKETER TAKE 1/6; tombol Previous/Next | Semua carousel dibangun dengan tombol Previous/Next dan counter; transisi geser stand-in 0,4 detik | Tidak — durasi asli "tidak tercatat", nilai stand-in diungkap di §11 |
| 10 | Trust | Angka settled | 45%, 16%, 38% | Sama, dengan count-up stand-in 1,2 detik | Tidak |
| 11 | Job Security | Angka settled | 1/3, 28/20/15/5/1, 55%, 36%, 70%, 2/3 | Sama (1/3, 2/3, dan 28/20/15/5/1 statis; 55%/36%/70% count-up stand-in 1,2 detik) | Tidak |
| 12 | Appendix | Angka settled | 1,745 / 921 / 824, 12/11/5%, 18/17/17%, 39/28/15/14/9/1%, 21%/10% | Sama (1,745 diformat dengan koma; count-up stand-in 1,2 detik) | Tidak |
| 13 | Semua | Teks terpotong | Banyak kalimat terpotong di tepi viewport ([truncated]) | Dibangun sampai kata lengkap terakhir yang terlihat, diakhiri "…" sebagai penanda pemotongan; tidak ada kata yang dilengkapi | Tidak — kelanjutan tidak teramati (§12) |
| 14 | Semua | Scroll reveal | Blok teks/kartu muncul saat di-scroll ke pandangan | Fade-in stand-in 0,6 detik via IntersectionObserver | Tidak — durasi asli "tidak tercatat", nilai stand-in diungkap di §11 |
| 15 | Semua | Cookie bar | Bar persetujuan cookie muncul di load 2, tidak diklik | Tidak ada di build | Tidak — teksnya hanya di §12 |
| 16 | Footer | Halaman Pricing | Tautan "Pricing" di footer | Tautan tampil sebagai teks footer; halaman Pricing tidak dibangun | Tidak — halaman tidak dibuka (§12) |
| 17 | Semua | Animasi §8A | 3/4 Terverifikasi; semua durasi "tidak tercatat" | Count-up, carousel, dan reveal diimplementasikan dengan durasi stand-in yang diungkap; hover TOC statis | Tidak — nilai stand-in diungkap di §11 |
| 18 | Semua | Audio/video | Kartu kutipan audio/video dengan thumbnail waveform + tombol play; tidak ada audio yang diputar | Thumbnail waveform statis; tombol play tidak ada/tidak memutar apa pun; tanpa elemen audio | Tidak |
