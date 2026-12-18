# Laporan Beda — Ledgerly Prime (gabungan No. 951)

Perbandingan antara situs asli (laporan inspeksi batch 151) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Video demo "Record a walkthrough" | Tampilan waktu berubah antar screenshot dalam satu load (0:06, lalu 0:05, lalu 0:02; 0:01 setelah reload) | Dibangun sebagai player dengan tampilan waktu STATIS "0:02" sesuai screenshot terakhir dalam satu load (bukan timer berjalan) + §11; durasi asli 10 detik, loop (§8A r1 Terverifikasi, terpetakan dari terminal) | Tidak — §8A r1 Terverifikasi, durasi terisi dari terminal |
| 2 | Homepage | Fade-in hero / product-preview | Tanpa mid-transition tertangkap | Dibangun statis (tanpa fade-in) + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Header sticky | Tetap di atas saat scroll | Dibangun sebagai header statis di atas halaman + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "Try now" dan "Features" | Tanpa perubahan terlihat di screenshot | Dibangun tanpa efek hover terlihat + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | Scroll-reveal section | Section muncul saat scroll, tanpa mid-transition tertangkap | Dibangun statis (semua section langsung terlihat) + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Loading gambar | Indikator loading | Dibangun tanpa indikator loading + §11 | Tidak — §8A r6 BELUM |
| 7 | Homepage | Logo + baris "Trusted by" | Kosong di load 1 (ruang putih kosong), terisi di load 2; nama-nama klien kosong atau terpotong dan tidak dikutip | Dibangun TERISI (keadaan load 2) + §11; nama klien TIDAK dibangun — baris berupa blok logo placeholder tanpa nama | Tidak |
| 8 | Homepage | Typo "Workflows" | "Take a quick tour to see how Workflows works." (tertulis "Workflows" di halaman) | Dibangun verbatim "Workflows" + §11 — TIDAK diperbaiki | Tidak |
| 9 | Homepage | Label demo | Beberapa label demo kosong atau terpotong di screenshot dan tidak dikutip | TIDAK dibangun + §11 | Tidak |
| 10 | /features | Kartu "Most used" | Dua kartu luar ter-render sebagai panel abu pucat kosong, gambar tengah ter-render | Dibangun sebagai panel kosong (dua kartu luar) + §11; kartu tengah placeholder gambar | Tidak |
| 11 | /features | Halaman kedua Features | "Everything Ledgerly Prime does", "No pitch, no bloat. Just what each feature does and who it helps, so you can tell in a minute whether Ledgerly Prime covers what you need.", filter pills "Collecting feedback", "Working with clients", "Managing the work", "Plugins and integrations", "Speed and quality", heading "Most used" | Dibangun sebagai view kedua di file yang sama (top view) | Tidak |
| 12 | Homepage | Footer | "About", "Careers", "Pricing", "Features", "ProNet", "Microblog", "Compare Ledgerly Prime", "Ledgerly Prime vs Markpin", "Ledgerly Prime vs Rulet", "Ledgerly Prime vs Bugflock", "Ledgerly Prime vs Pastelo", "Ledgerly Prime vs Loopcast", "FAQs", "Help center", "Contact", "Feature requests", "Policies", "Privacy policy", "I *Heart* Ledgerly Prime", "© 2025 All Rights Reserved by Ledgerly Prime" | Dibangun apa adanya | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Timer video demo (§8A r1, Terverifikasi): tampilan waktu dibangun STATIS "0:02" sesuai screenshot terakhir dalam satu load — bukan timer berjalan (§11). Durasi asli video 10 detik, loop, terpetakan dari terminal (ffprobe 10,000 detik, autoplay + loop, timer = currentTime).
- Fade-in hero, header sticky, hover, scroll-reveal, loading gambar (§8A r2–r6, BELUM): tanpa mid-transition tertangkap — dibangun statis (§11).
- Logo + baris "Trusted by" (§11): kosong di load 1, dibangun terisi (load 2); nama-nama klien tidak dikutip karena kosong/terpotong — baris dibangun sebagai blok logo placeholder tanpa nama.
- Typo "Workflows" (§11): dibangun verbatim, TIDAK diperbaiki.
- Kartu "Most used" luar di Features (§11): ter-render panel abu kosong di situs asli — dibangun sebagai panel kosong.
- Label demo yang kosong/terpotong (§12): tidak dikutip, TIDAK dibangun.
- Tidak ada cookie banner, strip, atau modal di homepage maupun halaman Features.
