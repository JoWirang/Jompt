# Laporan Beda — OrbitDesk East (gabungan No. 1068)

Perbandingan antara situs asli (laporan inspeksi batch 174) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hover tautan "Talk to us" (§8A r1) | Tautan menjadi bergaris bawah biru | Dibangun: hover memberi underline biru (swap statis, tanpa gerak) + §11 | Tidak — BELUM, hover underline |
| 2 | Homepage | Hover ikon menu hamburger (§8A r2) | Tidak ada perubahan terlihat; tidak ada menu yang terbuka | Ikon hamburger dibangun statis; tanpa efek hover dan tanpa menu + §11 | Tidak — BELUM |
| 3 | Homepage | Load / reload hero (§8A r3) | Tidak ada perubahan tertangkap; reload langsung ke hero lengkap | Dibangun sebagai konten statis; tanpa animasi load + §11 | Tidak — BELUM |
| 4 | Homepage | Scroll section (§8A r4) | Konten berubah mengikuti posisi scroll | Dibangun sebagai konten statis; tanpa animasi reveal + §11 | Tidak — BELUM, scroll-driven |
| 5 | Homepage | Grafis hero | Bentuk-bentuk datar tebal: lingkaran jingga-merah, papan catur hitam-putih, kotak biru terang dengan mata putih, setengah lingkaran kuning, segitiga merah, kuning, merah muda, biru dengan garis tipis hitam memancar | Dibangun sebagai bentuk-bentuk CSS sederhana (lingkaran, kotak mata, papan catur, setengah lingkaran, segitiga) + §12 | Tidak — bentuk CSS, bukan gambar asli |
| 6 | Homepage | Hero | "Your Cloud" hitam + "Ops Team" biru terang, sangat besar dan tebal | Dibangun apa adanya | Tidak |
| 7 | Homepage | Section | "Your own Ops Team", "Why you need us" / "Managed Kubernetes", "What we do" / "Industry experts", "Who we are", "We're your Cloud Operations" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Footer | "Home", "Services", "Why us?", "About", "Docs", "Contact", "Careers", "Press", "Terms & Legal", "© OrbitDesk East" | Dibangun apa adanya; "Services" membuka view halaman kedua, tautan lain data-dead + §11 | Tidak |
| 9 | Services | Halaman kedua | "What we do for you", "We learn your application, take responsibility for your operations, work with your developers, and help your business succeed.", "Using Kubernetes, your OrbitDesk East Ops Team expertly deploys containerized solutions for your application. We handle all aspects of managing and monitoring your cloud" (terpotong di tepi bawah) | Dibangun sebagai view terpisah di file yang sama; teks kedua ditulis apa adanya + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Semua animasi (§8A r1–r4): BELUM — tidak ada animasi di build; hover "Talk to us" hanya underline statis, hamburger tanpa menu.
- Grafis hero: dibangun sebagai bentuk-bentuk CSS sederhana, bukan gambar asli.
- Tidak ada teks cookie atau privasi yang terlihat — hanya nama tautan footer "Terms & Legal" (lihat §12 spec/prompt).
- Tidak ada stand-in berangka di build ini.
