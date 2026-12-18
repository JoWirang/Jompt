# Laporan Beda — Atelier Nord West (gabungan No. 723)

Perbandingan antara situs asli (laporan inspeksi batch 105) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Video/slideshow | Slide dan timecode maju: "Maker's Table" 2-4 00:00:11 → "Brightbean" 3-4 00:00:13 → "Mamma Rossi" 4-4 00:00:23 → "Punchlines" 1-4 00:00:26 | Placeholder video berlabel dengan 4 slide yang tertangkap, berganti tiap 8 detik (stand-in §11), timecode maju tiap detik dari 00:00:11 | Tidak — §8A r1 Terverifikasi, durasi tidak tercatat; 8 detik/slide adalah stand-in, bukan nilai terukur |
| 2 | Homepage | Layar loading | Persentase naik 0% → 11% → 100%; "Port Ellery, NM", "Cinematographer", "2.39:1", "FPS: 24" | Splash loading singkat dengan teks loading yang teramati, lalu video | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover "View Work" | Tidak ada perubahan terlihat (2×) | Tanpa perubahan saat hover | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "Atelier Nord West, NSC" | Tidak ada perubahan terlihat (2×) | Tanpa perubahan saat hover | Tidak — §8A r4 BELUM |
| 5 | Homepage | Scroll | Video terus berjalan dan loop; tidak ada gerakan khusus scroll; tidak ada section lain | Video placeholder terus berganti slide dan loop; tidak ada section lain | Tidak — §8A r5 BELUM |
| 6 | Homepage | Bar atas + video | "Atelier Nord West, NSC" / jam PST "(Port Ellery)" / "View Work" / timecode / tombol menu hitam / braket fokus putih / "02" "03" / "Instagram" / "Open" / panah melingkar | Dibangun apa adanya; jam memakai jam JS asli zona PST (angka live) | Tidak |
| 7 | /projects | Halaman kedua | "Featured" / "Projects" / "Work" "(12)" / "View" / "1 \| 2" / "Filters +" / "00:00:58" / dua still (adegan pesta, hidangan di piring); judul proyek tidak terlihat | Dibangun sebagai view kedua di file yang sama (klik "View Work"); dua placeholder still; judul proyek tidak dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Slideshow (§8A baris 1, Terverifikasi): durasi tidak tercatat — tidak ada interval slideshow di CSS; video aset VidCDN diputar JS (`.fade-in` 1.5s dan marquee `scroll` 15s tidak dipakai di homepage). Stand-in build 8 detik/slide (preseden 585) hanya stand-in, bukan nilai terukur — §8A tetap "tidak tercatat".
- Video asli (§12): aset video VidCDN — diganti placeholder video berlabel dengan 4 slide yang tertangkap ("Maker's Table", "Brightbean", "Mamma Rossi", "Punchlines") + §11.
- Jam live (§7, §11): "20:58 PST" maju selama observasi — build memakai jam JS asli zona PST (Etc/GMT+8), bukan angka statis.
- Judul proyek di /projects (§12): tidak terlihat di screenshot — tidak dibangun.
- Tidak ada cookie banner, pop-up, atau modal di situs ini.
