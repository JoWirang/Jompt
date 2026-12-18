# Laporan Beda — Dispatch Press Lab (gabungan No. 1043)

Perbandingan antara situs asli (laporan inspeksi batch 169) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero media auto-cycle (§8A r1) | Frame berubah (3D biru → label tenun → kaos Club Piscine) pada posisi scroll sama tanpa scroll di antaranya; ternyata SATU video reel, bukan slideshow | Dibangun sebagai SATU area "Video placeholder — reel hero" (satu putaran 63,16 detik, autoplay + loop), BUKAN pergantian slide + §11 | Tidak — nilai terukur, bentuk build sesuai mekanisme asli |
| 2 | Homepage | Kartu template + gambar proyek (§8A r3) | Beberapa tampil sebagai kotak placeholder abu-abu dengan silang diagonal di semua load | Dibangun sebagai kotak placeholder abu-abu dengan silang diagonal + §11 | Tidak — BELUM, bukan gerak |
| 3 | Homepage | Hover "Projects"/"Services" (§8A r2) | Tanpa perubahan terlihat | Tanpa efek hover di build + §11 | Tidak — BELUM |
| 4 | Homepage | Kartu proyek + footer (§8A r4) | Tampil saat scroll | Dibangun sebagai konten statis; tanpa animasi reveal + §11 | Tidak — BELUM, scroll-driven |
| 5 | Homepage | Header | "Dispatch Press Lab", "Projects", "Services", "Collection", "About", "Fr" | Dibangun apa adanya; "Projects" membuka view halaman kedua, tautan lain data-dead + §11 | Tidak |
| 6 | Homepage | Intro | "Dispatch Press Lab is an independent design studio based in Montreal. We are passionate about the craft of branding, digital design and motion. Our approach is rooted in our values, our attention to detail and our capacity to innovate." | Dibangun apa adanya | Tidak |
| 7 | Homepage | Area hero | Sempat gradien pucat dengan kartu template, lalu hitam di reload final | Area video placeholder berlatar gelap + §11 | Tidak |
| 8 | Homepage | Footer | "FORUM", "Identity", "Selected Clients" + 15 klien, "Hey", "Bring us a challenge.", "Let's talk.", "Montreal", "Toronto", "New York", "Paris", "Work with us", "Careers", "© Dispatch Press Lab", "Contact", "Forum", "Instagram", "Dark mode" | Dibangun apa adanya | Tidak |
| 9 | Projects | Halaman kedua | "Marques", "Projects", "Industry", "Service", "Club Piscine", "Evolving an Iconic Québec Brand", "Midi", "Midi Tequila", "TEQUILA BLANCO", "midi", "Apple", "Confidentiel" | Dibangun sebagai view terpisah di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Isi video reel: satu video 63,16 detik — build hanya area "Video placeholder" dengan label frame-frame yang teramati; bukan slideshow (perintah tugas + mekanisme terminal).
- Gambar yang tidak tersedia (§8A r3, BELUM): dibangun sebagai placeholder abu-abu dengan silang diagonal, persis seperti tampilan aslinya; isinya tidak "diperbaiki".
- Hover (r2) dan reveal saat scroll (r4): BELUM — tanpa efek gerak di build.
- "First name Last name" terpotong di screenshot — dibiarkan apa adanya, tidak dilengkapi.
- Tidak ada stand-in berangka di build ini; §8A r1 terisi nilai terukur (63,16 detik), baris lain tetap "tidak tercatat".
