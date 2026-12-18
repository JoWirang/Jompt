# Laporan Beda — Freja Lind (gabungan No. 1024)

Perbandingan antara situs asli (laporan inspeksi batch 165) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Loading | Layar loading | "EST. 2002" / "Loading" / lalu kata besar "Space" di latar biru gelap pekat | Dibangun sebagai view loading fullscreen (biru gelap, teks putih); beralih otomatis ke homepage setelah 2 detik | Tidak — 2 detik adalah stand-in build (§11); §8A baris 1 BELUM, "tidak tercatat" |
| 2 | Homepage | Header | "Freja Lind", "MENU", "WRITE" | Dibangun apa adanya; "MENU" dan "WRITE" di panel samping hitam | Tidak |
| 3 | Homepage | Area proyek | "01.03", "Project", "ALL PROJECTS", "Living", "Space", "Future", "N°001", "Villa MR", "Italy", "DISCOVER MORE" | Dibangun apa adanya di panel kiri putih | Tidak |
| 4 | Homepage | Foto hero | Foto warna rumah kaca modern saat senja, cahaya kuning hangat di dalam | Dibangun sebagai kotak berlabel (bukan foto asli); tidak ada aset foto yang diunduh | Tidak — foto asli tidak tersedia di build |
| 5 | Homepage | Modal cookie "Notice" | Modal hitam tengah halaman dengan teks cookie + "Learn more", "Reject all", "Accept all" | TIDAK dibangun (aturan: banner cookie tidak pernah di build); teksnya dicatat di §12 spec/prompt | Tidak — sesuai aturan cookie |
| 6 | Homepage | Isi di bawah hero | Tidak teramati (tidak ada scroll) | Tidak dibangun | Tidak — §12 |
| 7 | Homepage | Hover | Tidak teramati (tidak ada hover) | Tidak ada efek hover yang dibangun | Tidak — §12 |
| 8 | — | Halaman kedua | Tidak dibuka (situs di-skip di bawah aturan cookie) | Tidak dibangun | Tidak — §12 |

## Yang tidak bisa direplika (dan kenapa)

- Layar loading (§8A baris 1, BELUM, "tidak tercatat"): hanya dua status statis tertangkap; nilai terminal (stagger `transform .8s` per-karakter dan keyframe `fadeOutInX .8s`) terminal-only, TIDAK dipetakan sebagai fill karena baris BELUM. Build memakai stand-in 2 detik untuk peralihan loading → homepage (tercatat di §11 spec, prompt, dan laporan ini).
- Modal cookie (§8A baris 2, BELUM, "tidak tercatat"): kemunculan saja tanpa gerak tertangkap; modal TIDAK dibangun, teksnya hanya dicatat di §12.
- Isi di bawah hero, efek hover, halaman kedua, dan footer: tidak teramati karena situs di-skip di bawah aturan cookie (load 1 saja, tanpa scroll/hover/halaman kedua) — tidak dibangun (§12).
- Foto hero: dibangun sebagai kotak berlabel, bukan foto asli.
