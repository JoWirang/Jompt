# Laporan Beda — Ridgeline 48 (gabungan No. 1037)

Perbandingan antara situs asli (laporan inspeksi batch 168) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Foto Bumi berputar di hero (§8A r1) | Muka Bumi berubah Asia/Australia → Amerika Selatan/Atlantik antar screenshot satu load, posisi scroll sama — gerak otonom; mekanisme video autoplay + loop, durasi loop tidak terukur | Dibangun sebagai "Video placeholder — Earth rotating (autoplay, loop)" tanpa klaim durasi dan TANPA stand-in angka + §11 | Tidak — §8A r1 Terverifikasi, durasi tetap "tidak tercatat" |
| 2 | Homepage | Globe wireframe di hero (§8A r2) | Tidak berubah antar screenshot | Dibangun statis + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Grafik molekul bagian biru (§8A r3) | Grafik bergerak/menata ulang saat scroll | Dibangun sebagai placeholder [GAMBAR] molekul statis + §11 | Tidak — §8A r3 BELUM (scroll-driven) |
| 4 | Homepage | Panel step "How we do it" (§8A r4) | Nomor dan teks step berubah saat scroll | Dibangun sebagai daftar step 1–4.2 penuh (state akhir) + §11 | Tidak — §8A r4 BELUM (scroll-driven) |
| 5 | Homepage | Link header ketiga (§8A r5) | Label berganti "Dashboard"/"Customers" antar screenshot, instant swap tanpa gerak | Dibangun dengan label "Dashboard"; varian "Customers" didokumentasikan di §6/§7 + §11 | Tidak — §8A r5 BELUM (instant swap) |
| 6 | Homepage | Konten hero saat load (§8A r6) | Bumi sempat masih memuat di screenshot pertama | Dibangun langsung sebagai state akhir; loader TIDAK dibangun + §11 | Tidak — §8A r6 BELUM (loading) |
| 7 | Homepage | Gambar step hilang | Di 2 posisi scroll gambar step tidak tampil, area kosong | Dibangun sebagai placeholder [GAMBAR] + §11 | Tidak — anomali observasi |
| 8 | Homepage | Teks terpotong | "Then they are combined in a mixing tank where the water molecules move from the salt water to the so", "5 Retire water credits to offset water" | Dibangun persis seperti tertangkap, tanpa dilengkapi + §11 | Tidak |
| 9 | Lab (eksternal) | Halaman kedua Lab | ridgeline48.example (tab baru): "Ridgeline 48", "Water Information Certification System DAO", "Platform Statistics", "Create account", "Launch app", dan seterusnya | TIDAK dibangun — situs eksternal + §11 | Tidak — halaman kedua eksternal |
| 10 | Homepage | Form kontak | "Name", "Email", "Message", "Submit" | Dibangun sebagai form statis (tidak mengirim) + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto Bumi berputar (§8A r1, Terverifikasi): video autoplay + loop, durasi loop tidak terukur dari terminal — dibangun sebagai video placeholder tanpa angka durasi, tanpa stand-in.
- Globe wireframe (§8A r2, BELUM): tidak berubah — dibangun statis.
- Grafik molekul (§8A r3, BELUM): scroll-driven — dibangun placeholder statis.
- Panel step (§8A r4, BELUM): scroll-driven — dibangun daftar penuh tanpa animasi.
- Swap label header (§8A r5, BELUM): instant swap — dibangun label "Dashboard", varian "Customers" didokumentasikan.
- Hero saat load (§8A r6, BELUM): loading — dibangun state akhir, loader TIDAK dibangun.
- Gambar step hilang di 2 posisi scroll: dibangun placeholder [GAMBAR] + §11.
- Halaman kedua Lab (ridgeline48.example): situs eksternal — TIDAK dibangun.
- Tidak ada stand-in berangka di build ini; §8A r1 tetap "tidak tercatat" untuk durasi.
- Tidak ada teks cookie banner, strip, atau modal di situs ini.
